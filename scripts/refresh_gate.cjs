'use strict';

// Decide whether a data refresh run should do the work.
//
// GitHub's scheduler regularly delivers cron events hours late (measured 3–23 h
// on this repository), so the on-time trigger is an external workflow_dispatch
// with if_due=true, and several GitHub cron slots act as fallbacks. Every
// trigger of either kind refreshes only when no published refresh has finished
// since the most recent 16:00 New York market close. Manual runs (if_due=false)
// always refresh.

const CLOSE_HOUR = 16;
const ZONE = 'America/New_York';
const PUBLISH_STEP = 'Publish validated data against latest main';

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

// 16:00 New York on a calendar date. DST switches at 02:00, so 16:00 is never
// ambiguous; take the offset that applies at that afternoon.
function closeOn({ year, month, day }) {
  const wall = Date.UTC(year, month - 1, day, CLOSE_HOUR);
  const guess = new Date(wall - zoneOffsetMinutes(new Date(wall)) * 60000);
  return new Date(wall - zoneOffsetMinutes(guess) * 60000);
}

function latestClose(now) {
  const today = closeOn(nyDate(now));
  if (today <= now) return today;
  const { year, month, day } = nyDate(now);
  const previous = new Date(Date.UTC(year, month - 1, day - 1, 12));
  return closeOn({ year: previous.getUTCFullYear(), month: previous.getUTCMonth() + 1, day: previous.getUTCDate() });
}

function published(job) {
  return job.name === 'refresh' && job.conclusion === 'success' && Array.isArray(job.steps)
    && job.steps.some(step => step.name === PUBLISH_STEP && step.conclusion === 'success');
}

module.exports = async function refreshGate({ github, context, core, now = new Date() }) {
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
  const runs = await github.paginate('GET /repos/{owner}/{repo}/actions/workflows/{workflow_id}/runs', {
    owner, repo, workflow_id: 'refresh-data.yml', branch: 'main',
    created: '>=' + close.toISOString().replace(/\.\d{3}Z$/, 'Z'), per_page: 100
  });
  for (const run of runs) {
    // A later deploy failure does not undo the data commit, so judge the refresh job.
    if (run.id === context.runId || run.status !== 'completed') continue;
    const jobs = await github.paginate('GET /repos/{owner}/{repo}/actions/runs/{run_id}/jobs',
      { owner, repo, run_id: run.id, per_page: 100 });
    if (jobs.some(published)) {
      return decide(false, `Run ${run.id} already published data after the ${close.toISOString()} close.`);
    }
  }
  const lateHours = (now - close) / 3600000;
  if (lateHours > 3) {
    core.warning(`No published refresh yet for the ${close.toISOString()} close (${lateHours.toFixed(1)} h late); `
      + 'check the external trigger.');
  }
  return decide(true, `No published refresh since the ${close.toISOString()} close; refreshing now.`);
};

module.exports.latestClose = latestClose;
