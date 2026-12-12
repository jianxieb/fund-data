const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const gate = require('../scripts/refresh_gate.cjs');

const PUBLISH = 'Publish validated data against latest main';

// Published catalogs as the gate's sparse checkout sees them; VIX caught up unless a test says otherwise.
function catalogs({ ndx = '2026-12-11', gspc = '2026-12-11', vix = '2026-12-11', vixStatus = 'available' } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'refresh-gate-'));
  const write = (file, assets) => {
    fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    fs.writeFileSync(path.join(root, file), JSON.stringify({ schemaVersion: 1, assets }));
  };
  write('data/return-comparison/catalog.json', [
    { id: 'index:^NDX', status: 'available', asOf: ndx },
    { id: 'index:^GSPC', status: 'available', asOf: gspc },
    { id: 'etf:QQQ', status: 'available', asOf: '2026-12-31' }
  ]);
  write('data/condition-study/catalog.json', [{ id: 'index:^VIX', status: vixStatus, asOf: vix }]);
  return root;
}

function harness({ event = 'schedule', inputs, runs = [], jobs = {}, root = catalogs() } = {}) {
  const state = { outputs: {}, warnings: [], queries: [] };
  const github = {
    paginate: async (route, params) => {
      assert.equal(params.owner, 'owner');
      assert.equal(params.repo, 'fund-data');
      if (route.endsWith('/workflows/{workflow_id}/runs')) {
        assert.equal(params.workflow_id, 'refresh-data.yml');
        assert.equal(params.branch, 'main');
        state.queries.push(params.created);
        return runs;
      }
      assert.ok(route.endsWith('/runs/{run_id}/jobs'));
      return jobs[params.run_id] || [];
    }
  };
  const core = { info() {}, warning: text => state.warnings.push(text),
    setOutput: (key, value) => { state.outputs[key] = value; } };
  state.execute = now => gate({ github, core, now: new Date(now), root,
    context: { eventName: event, runId: 500, repo: { owner: 'owner', repo: 'fund-data' },
      payload: inputs ? { inputs } : {} } });
  return state;
}

const publishedAt = startedAt => [{ name: 'refresh', conclusion: 'success', started_at: startedAt,
  steps: [{ name: PUBLISH, conclusion: 'success' }] }];
// The on-time refresh for the 2026-12-11 close: 16:05 New York, before that day's VIX settles.
const publishedJob = publishedAt('2026-12-11T21:05:00Z');

test('the latest close follows New York daylight saving time', () => {
  // EST: 16:00 New York = 21:00 UTC.
  assert.equal(gate.latestClose(new Date('2026-12-10T21:00:00Z')).toISOString(), '2026-12-10T21:00:00.000Z');
  assert.equal(gate.latestClose(new Date('2026-12-10T20:59:59Z')).toISOString(), '2026-12-09T21:00:00.000Z');
  assert.equal(gate.latestClose(new Date('2026-12-11T03:00:00Z')).toISOString(), '2026-12-10T21:00:00.000Z');
  // EDT: 16:00 New York = 20:00 UTC.
  assert.equal(gate.latestClose(new Date('2026-07-01T20:05:00Z')).toISOString(), '2026-07-01T20:00:00.000Z');
  // Days after the spring and autumn switches.
  assert.equal(gate.latestClose(new Date('2026-03-08T22:00:00Z')).toISOString(), '2026-03-08T20:00:00.000Z');
  assert.equal(gate.latestClose(new Date('2026-03-08T19:00:00Z')).toISOString(), '2026-03-07T21:00:00.000Z');
  assert.equal(gate.latestClose(new Date('2026-11-01T22:00:00Z')).toISOString(), '2026-11-01T21:00:00.000Z');
  assert.equal(gate.latestClose(new Date('2026-11-01T20:30:00Z')).toISOString(), '2026-10-31T20:00:00.000Z');
});

test('manual runs always refresh without reading run history', async () => {
  for (const inputs of [{}, { if_due: false }, { if_due: 'false' }]) {
    const state = harness({ event: 'workflow_dispatch', inputs });
    assert.equal((await state.execute('2026-12-10T22:00:00Z')).run, true);
    assert.equal(state.outputs.run, 'true');
    assert.deepEqual(state.queries, []);
  }
});

test('the first due trigger after a close refreshes and asks only for runs after that close', async () => {
  for (const [event, inputs] of [['schedule', undefined], ['workflow_dispatch', { if_due: 'true' }],
    ['workflow_dispatch', { if_due: true }]]) {
    const state = harness({ event, inputs });
    assert.equal((await state.execute('2026-12-10T21:05:00Z')).run, true);
    assert.deepEqual(state.queries, ['>=2026-12-10T21:00:00Z']);
    assert.deepEqual(state.warnings, []);
  }
});

test('later triggers skip once a refresh has published since the close', async () => {
  const state = harness({ runs: [{ id: 7, status: 'completed', conclusion: 'success' }], jobs: { 7: publishedJob } });
  assert.equal((await state.execute('2026-12-11T09:59:00Z')).run, false);
  assert.equal(state.outputs.run, 'false');
});

test('a publish that later failed to deploy still counts; skipped, failed or validation-only runs do not', async () => {
  const deployFailed = harness({ runs: [{ id: 7, status: 'completed', conclusion: 'failure' }], jobs: { 7: publishedJob } });
  assert.equal((await deployFailed.execute('2026-12-11T01:00:00Z')).run, false);

  const notDone = [
    [],
    [{ name: 'refresh', conclusion: 'skipped', steps: [] }],
    [{ name: 'refresh', conclusion: 'failure', steps: [{ name: PUBLISH, conclusion: 'skipped' }] }],
    [{ name: 'refresh', conclusion: 'success', steps: [{ name: PUBLISH, conclusion: 'skipped' }] }]
  ];
  for (const jobs of notDone) {
    const state = harness({ runs: [{ id: 8, status: 'completed', conclusion: 'success' }], jobs: { 8: jobs } });
    assert.equal((await state.execute('2026-12-11T01:00:00Z')).run, true);
  }
  const running = harness({ runs: [{ id: 9, status: 'in_progress' }, { id: 500, status: 'completed' }],
    jobs: { 9: publishedJob, 500: publishedJob } });
  assert.equal((await running.execute('2026-12-11T01:00:00Z')).run, true);
});

test('a refresh still missing hours after the close warns about the external trigger', async () => {
  const state = harness();
  assert.equal((await state.execute('2026-12-11T03:00:00Z')).run, true);
  assert.equal(state.warnings.length, 1);
  assert.match(state.warnings[0], /6\.0 h late/);
});

test('the VIX settlement hour follows New York daylight saving time', () => {
  assert.equal(gate.vixSettled('2026-12-11').toISOString(), '2026-12-11T22:00:00.000Z');
  assert.equal(gate.vixSettled('2026-07-01').toISOString(), '2026-07-01T21:00:00.000Z');
});

test('the late VIX date is the latest index close that the published VIX has not reached', () => {
  assert.equal(gate.lateVixDate(catalogs()), null);
  assert.equal(gate.lateVixDate(catalogs({ vix: '2026-12-12' })), null);
  assert.equal(gate.lateVixDate(catalogs({ vix: '2026-12-10' })), '2026-12-11');
  // Either index can carry the newer close; other assets in the catalog are not the page's reference date.
  assert.equal(gate.lateVixDate(catalogs({ ndx: '2026-12-10', gspc: '2026-12-11', vix: '2026-12-10' })), '2026-12-11');
  assert.equal(gate.lateVixDate(catalogs({ vix: '2026-12-11', vixStatus: 'unavailable' })), '2026-12-11');
  const empty = fs.mkdtempSync(path.join(os.tmpdir(), 'refresh-gate-'));
  assert.throws(() => gate.lateVixDate(empty), /ENOENT/);
});

test('a published close missing its VIX waits for settlement instead of refreshing again at once', async () => {
  const state = harness({ root: catalogs({ vix: '2026-12-10' }),
    runs: [{ id: 7, status: 'completed', conclusion: 'success' }], jobs: { 7: publishedJob } });
  const decision = await state.execute('2026-12-11T21:40:00Z');
  assert.equal(decision.run, false);
  assert.match(decision.reason, /late-close-followup/);
  assert.deepEqual(state.warnings, []);
});

test('after settlement a due trigger refreshes again while the published VIX lags the index close', async () => {
  const runs = [{ id: 7, status: 'completed', conclusion: 'success' }];
  const lagging = harness({ root: catalogs({ vix: '2026-12-10' }), runs, jobs: { 7: publishedJob } });
  const decision = await lagging.execute('2026-12-12T02:30:00Z');
  assert.equal(decision.run, true);
  assert.match(decision.reason, /2026-12-11 index close but not its VIX; catch-up refresh 1 of 3/);
  assert.deepEqual(lagging.queries, ['>=2026-12-11T21:00:00Z']);

  const caughtUp = harness({ runs, jobs: { 7: publishedJob } });
  assert.equal((await caughtUp.execute('2026-12-12T02:30:00Z')).run, false);
});

test('catch-up refreshes stop after three attempts since settlement and warn', async () => {
  const runs = [7, 8, 9, 10].map(id => ({ id, status: 'completed', conclusion: 'success' }));
  const jobs = { 7: publishedJob, 8: publishedAt('2026-12-11T23:47:00Z'), 9: publishedAt('2026-12-12T02:20:00Z') };
  const two = harness({ root: catalogs({ vix: '2026-12-10' }), runs, jobs });
  const decision = await two.execute('2026-12-12T03:00:00Z');
  assert.equal(decision.run, true);
  assert.match(decision.reason, /catch-up refresh 3 of 3/);

  jobs[10] = publishedAt('2026-12-12T02:50:00Z');
  const three = harness({ root: catalogs({ vix: '2026-12-10' }), runs, jobs });
  assert.equal((await three.execute('2026-12-12T03:00:00Z')).run, false);
  assert.equal(three.warnings.length, 1);
  assert.match(three.warnings[0], /after 3 refreshes/);
});

test('the first due trigger after a close refreshes even when VIX also lags', async () => {
  const state = harness({ root: catalogs({ vix: '2026-12-10' }) });
  assert.equal((await state.execute('2026-12-11T21:05:00Z')).run, true);
});

test('unreadable catalogs keep the once-per-close rule and say why', async () => {
  const empty = fs.mkdtempSync(path.join(os.tmpdir(), 'refresh-gate-'));
  const state = harness({ root: empty, runs: [{ id: 7, status: 'completed', conclusion: 'success' }], jobs: { 7: publishedJob } });
  assert.equal((await state.execute('2026-12-12T02:30:00Z')).run, false);
  assert.equal(state.warnings.length, 1);
  assert.match(state.warnings[0], /Cannot compare the published VIX and index dates/);
});
