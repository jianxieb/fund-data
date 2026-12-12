'use strict';

// Decide whether a data refresh run should do the work.
//
// GitHub's scheduler regularly delivers cron events hours late (measured 3–23 h
// on this repository), so the on-time trigger is an external workflow_dispatch
// with if_due=true, and several GitHub cron slots act as fallbacks. Every
// trigger of either kind refreshes only when no published refresh has finished
// since the most recent 16:00 New York market close. Manual runs (if_due=false)
// always refresh.
//
// The on-time refresh publishes the index close before that day's VIX exists:
// VIX settles after 16:15 New York and Cboe adds the row to its official
// history file hours later (about 21:10–21:30 New York in December 2026). A
// close therefore counts as done only once the published VIX has caught up
// with the published index close. Until then a due trigger after 17:00 New
// York on that day refreshes again, at most MAX_LATE_ATTEMPTS times per close;
// late-close-followup.yml sends that trigger as soon as Cboe has the row.

const fs = require('node:fs');
const path = require('node:path');

const CLOSE_HOUR = 16;
// SETTLED in scripts/build_condition_vix.py: no VIX row for a day is accepted before 17:00 New York.
const VIX_SETTLED_HOUR = 17;
const MAX_LATE_ATTEMPTS = 3;
const ZONE = 'America/New_York';
const PUBLISH_STEP = 'Publish validated data against latest main';
// The indices whose latest close the market-condition page uses as its reference date.
const INDEX_CATALOG = 'data/return-comparison/catalog.json';
const INDEX_IDS = ['index:^NDX', 'index:^GSPC'];
const VIX_CATALOG = 'data/condition-study/catalog.json';
const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;

function zoneOffsetMinutes(instant) {
  const name = new Intl.DateTimeFormat('en-US', { timeZone: ZONE, timeZoneName: 'longOffset' })
    .formatToParts(instant).find(part => part.type === 'timeZoneName').value;
  const match = name.match(/^GMT(?:([+-])(\d{2}):(\d{2}))?$/);
  if (!match) throw new Error('Unexpected time zone offset: ' + name);
  if (!match[1]) return 0;
  return (match[1] === '-' ? -1 : 1) * (Number(match[2]) * 60 + Number(match[3]));
}

function nyDate(instant) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
    timeZone: ZONE, year: 'numeric', month: '2-digit', day: '2-digit'
  }).formatToParts(instant).map(part => [part.type, part.value]));
  return { year: Number(parts.year), month: Number(parts.month), day: Number(parts.day) };
}

// A whole afternoon hour in New York on a calendar date. DST switches at
// 02:00, so these hours are never ambiguous; take the offset that applies then.
function atHour({ year, month, day }, hour) {
  const wall = Date.UTC(year, month - 1, day, hour);
  const guess = new Date(wall - zoneOffsetMinutes(new Date(wall)) * 60000);
  return new Date(wall - zoneOffsetMinutes(guess) * 60000);
}

function latestClose(now) {
  const today = atHour(nyDate(now), CLOSE_HOUR);
  if (today <= now) return today;
  const { year, month, day } = nyDate(now);
  const previous = new Date(Date.UTC(year, month - 1, day - 1, 12));
  return atHour({ year: previous.getUTCFullYear(), month: previous.getUTCMonth() + 1, day: previous.getUTCDate() }, CLOSE_HOUR);
}

// 17:00 New York on an ISO trading date: the earliest time its VIX close can be published.
function vixSettled(isoDay) {
  const [year, month, day] = isoDay.split('-').map(Number);
  return atHour({ year, month, day }, VIX_SETTLED_HOUR);
}

// The latest published index close that has no published VIX close yet, or null when VIX has caught up.
function lateVixDate(root = process.cwd()) {
  const assets = file => {
    const catalog = JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
    if (!Array.isArray(catalog.assets)) throw new Error(file + ' has no asset list');
    return catalog.assets;
  };
  const index = assets(INDEX_CATALOG)
    .filter(row => INDEX_IDS.includes(row.id) && row.status === 'available' && ISO_DAY.test(row.asOf || ''))
    .map(row => row.asOf).sort().pop();
  if (!index) throw new Error('no available index close in ' + INDEX_CATALOG);
  const vix = assets(VIX_CATALOG).find(row => row.id === 'index:^VIX');
  const vixDay = vix && vix.status === 'available' && ISO_DAY.test(vix.asOf || '') ? vix.asOf : '';
  return vixDay >= index ? null : index;
}

function publishedJob(jobs) {
  return jobs.find(job => job.name === 'refresh' && job.conclusion === 'success' && Array.isArray(job.steps)
    && job.steps.some(step => step.name === PUBLISH_STEP && step.conclusion === 'success'));
}

module.exports = async function refreshGate({ github, context, core, now = new Date(), root = process.cwd() }) {
  const event = context.eventName;
  const ifDue = event === 'schedule'
    || String(context.payload.inputs?.if_due ?? '').toLowerCase() === 'true';
  const decide = (run, reason) => {
    core.info(reason);
    core.setOutput('run', run ? 'true' : 'false');
    return { run, reason };
  };
  if (!ifDue) return decide(true, 'Manual run: refresh unconditionally.');

  const { owner, repo } = context.repo;
  const close = latestClose(now);
  // A missing or unreadable catalog leaves the once-per-close rule as it was.
  let late = null;
  try {
    late = lateVixDate(root);
  } catch (error) {
    core.warning('Cannot compare the published VIX and index dates: ' + error.message);
  }
  const runs = await github.paginate('GET /repos/{owner}/{repo}/actions/workflows/{workflow_id}/runs', {
    owner, repo, workflow_id: 'refresh-data.yml', branch: 'main',
    created: '>=' + close.toISOString().replace(/\.\d{3}Z$/, 'Z'), per_page: 100
  });
  const published = [];
  for (const run of runs) {
    // A later deploy failure does not undo the data commit, so judge the refresh job.
    if (run.id === context.runId || run.status !== 'completed') continue;
    const jobs = await github.paginate('GET /repos/{owner}/{repo}/actions/runs/{run_id}/jobs',
      { owner, repo, run_id: run.id, per_page: 100 });
    const job = publishedJob(jobs);
    if (!job) continue;
    if (!late) return decide(false, `Run ${run.id} already published data after the ${close.toISOString()} close.`);
    published.push(job);
  }
  if (!published.length) {
    const lateHours = (now - close) / 3600000;
    if (lateHours > 3) {
      core.warning(`No published refresh yet for the ${close.toISOString()} close (${lateHours.toFixed(1)} h late); `
        + 'check the external trigger.');
    }
    return decide(true, `No published refresh since the ${close.toISOString()} close; refreshing now.`);
  }
  const settled = vixSettled(late);
  if (now < settled) {
    return decide(false, `Published data has the ${late} index close; its VIX cannot settle before `
      + `${settled.toISOString()}, so late-close-followup.yml will trigger the catch-up.`);
  }
  const attempts = published.filter(job => Date.parse(job.started_at) >= settled.getTime()).length;
  if (attempts >= MAX_LATE_ATTEMPTS) {
    core.warning(`The published VIX still ends before ${late} after ${attempts} refreshes since `
      + `${settled.toISOString()}; leaving it to the next close.`);
    return decide(false, `VIX for ${late} still missing after ${attempts} catch-up refreshes.`);
  }
  return decide(true, `Published data has the ${late} index close but not its VIX; `
    + `catch-up refresh ${attempts + 1} of ${MAX_LATE_ATTEMPTS}.`);
};

module.exports.latestClose = latestClose;
module.exports.vixSettled = vixSettled;
module.exports.lateVixDate = lateVixDate;
module.exports.MAX_LATE_ATTEMPTS = MAX_LATE_ATTEMPTS;

// `node scripts/refresh_gate.cjs --late-vix-date` prints the index close still
// waiting for its VIX (nothing when VIX has caught up), for the refresh job.
if (require.main === module && process.argv[2] === '--late-vix-date') {
  process.stdout.write(lateVixDate() || '');
}
