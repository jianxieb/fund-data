const { test } = require('node:test');
const assert = require('node:assert/strict');
const gate = require('../scripts/refresh_gate.cjs');

const PUBLISH = 'Publish validated data against latest main';

function harness({ event = 'schedule', inputs, runs = [], jobs = {} } = {}) {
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
  state.execute = now => gate({ github, core, now: new Date(now),
    context: { eventName: event, runId: 500, repo: { owner: 'owner', repo: 'fund-data' },
      payload: inputs ? { inputs } : {} } });
  return state;
}

const publishedJob = [{ name: 'refresh', conclusion: 'success', steps: [{ name: PUBLISH, conclusion: 'success' }] }];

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
