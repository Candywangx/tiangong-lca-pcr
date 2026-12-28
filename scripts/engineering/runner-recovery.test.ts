import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { parse } from 'yaml';
import { githubApi, isAllocationFailure, parseRecoveryEvent, recoverRunnerAllocation, type Api, type RecoveryEvent } from './runner-recovery.ts';

const source = 'a'.repeat(40), repository = 'example/pcr', root = `/repos/${repository}`;
const failure = { annotation_level: 'failure', message: 'The job was not acquired by Runner of type hosted even after multiple attempts' };
function run(overrides: Record<string, unknown> = {}) {
  return { id: 100, run_attempt: 1, workflow_id: 20, path: '.github/workflows/validate.yml',
    event: 'push', head_sha: source, head_branch: 'main', head_repository: { full_name: repository },
    status: 'completed', conclusion: 'failure', ...overrides };
}
function job(overrides: Record<string, unknown> = {}) {
  return { id: 200, run_id: 100, run_attempt: 1, name: 'offline-distribution (macos-15, arm64)',
    status: 'completed', conclusion: 'cancelled', runner_id: 0, runner_name: '', steps: [], ...overrides };
}
function fixture(options: {
  run?: Record<string, unknown>; jobs?: Record<string, unknown>[]; annotations?: unknown[];
  branchSha?: string; newer?: Record<string, unknown>[]; pulls?: Record<string, unknown>[];
  freshRun?: Record<string, unknown>;
} = {}) {
  const current = run(options.run), calls: { route: string; method: string }[] = [];
  const context: RecoveryEvent = { repository, defaultBranch: 'main', run: current };
  let runReads = 0;
  const api: Api = async (route, method = 'GET') => {
    calls.push({ route, method });
    if (method === 'POST') { assert.notEqual(route, `${root}/actions/runs/100/rerun`); return null; }
    if (route === `${root}/actions/runs/100`) return ++runReads > 1 ? run(options.freshRun ?? options.run) : current;
    if (route === `${root}/branches/main`) return { commit: { sha: options.branchSha ?? source } };
    if (route === `${root}/commits/${source}/pulls?per_page=100&page=1`) return options.pulls ?? [];
    if (route.includes('/attempts/')) return { total_count: (options.jobs ?? [job()]).length, jobs: options.jobs ?? [job()] };
    if (route.endsWith('/annotations?per_page=100&page=1')) return options.annotations ?? [failure];
    if (route.includes('/actions/workflows/20/runs?')) return { workflow_runs: options.newer ?? [] };
    throw new Error(`Unexpected route: ${route}`);
  };
  return { context, api, calls };
}

test('confirmed acquisition failure is independent of OS, with both historical diagnostics', () => {
  for (const name of ['test-shards (corpus)', 'offline-distribution (macos-15, arm64)', 'sealed-distribution (windows-latest, x64)']) {
    assert.equal(isAllocationFailure(job({ name }), [failure]), true);
  }
  assert.equal(isAllocationFailure(job({ conclusion: 'failure' }), [{ ...failure,
    message: 'The job was not started because it repeatedly failed to be acquired (5 attempts).' }]), true);
  for (const overrides of [{ runner_id: 1 }, { runner_name: 'hosted' }, { steps: [{ conclusion: 'failure' }] },
    { conclusion: 'success' }, { conclusion: 'skipped' }, { status: 'in_progress' }]) {
    assert.equal(isAllocationFailure(job(overrides), [failure]), false);
  }
  for (const annotations of [[], [{ ...failure, annotation_level: 'notice' }], [{ ...failure, message: 'Due to capacity constraints, jobs targeting macOS arm64 runners may experience longer queue times.' }],
    [failure, { ...failure, message: 'Canceling since a higher priority waiting request exists' }],
    [failure, { ...failure, message: 'The operation was canceled.' }]]) {
    assert.equal(isAllocationFailure(job(), annotations), false);
  }
});

test('a cancelled macOS allocation targets its job ID and leaves successful jobs alone', async () => {
  const f = fixture({ jobs: [job(), job({ id: 201, name: 'contracts', conclusion: 'success', runner_id: 2 }),
    job({ id: 202, name: 'sealed-web', conclusion: 'skipped' }),
    job({ id: 203, name: 'validate', conclusion: 'failure', runner_id: 3,
      steps: [{ name: 'Enforce the selected lane without hiding missing or failed jobs', conclusion: 'failure' }] })] });
  assert.deepEqual(await recoverRunnerAllocation(f.context, f.api), {
    action: 'rerun', reason: 'confirmed-runner-allocation-failure', runId: 100, attempt: 1, jobIds: [200],
  });
  assert.deepEqual(f.calls.filter(c => c.method === 'POST'), [{ route: `${root}/actions/jobs/200/rerun`, method: 'POST' }]);
  assert.equal(f.calls.filter(c => c.route === `${root}/actions/runs/100`).length, 2);
  assert.equal(f.calls.filter(c => c.route === `${root}/branches/main`).length, 2);
});

test('multiple confirmed allocation failures use one failed-jobs request', async () => {
  const f = fixture({ jobs: [
    job({ name: 'contracts', conclusion: 'failure' }),
    job({ id: 201, name: 'sealed-web (webkit)', conclusion: 'failure' }),
    job({ id: 202, name: 'test-shards (core)', conclusion: 'success', runner_id: 3 }),
  ] });
  const result = await recoverRunnerAllocation(f.context, f.api);
  assert.deepEqual(result.jobIds, [200, 201]);
  assert.deepEqual(f.calls.filter(c => c.method === 'POST'),
    [{ route: `${root}/actions/runs/100/rerun-failed-jobs`, method: 'POST' }]);
});

test('attempt-bound or unknown jobs block partial recovery even alongside an independent job', async () => {
  for (const name of ['test-shards (core)', 'documentation', 'web-build', 'source-coverage', 'plan', 'unknown']) {
    const f = fixture({ jobs: [job(), job({ id: 201, name })] });
    assert.deepEqual(await recoverRunnerAllocation(f.context, f.api), {
      action: 'skip', reason: 'complete-attempt-required', runId: 100, attempt: 1, jobIds: [200, 201],
    });
    assert.equal(f.calls.some(c => c.method === 'POST'), false);
  }
});

test('a failed targeted request never falls back to a workflow rerun', async () => {
  const f = fixture({ jobs: [job({ name: 'sealed-distribution (macos-15, arm64)' })] });
  const attempts: string[] = [];
  await assert.rejects(recoverRunnerAllocation(f.context, async (route, method) => {
    if (method === 'POST') { attempts.push(route); throw new Error('request refused'); }
    return f.api(route, method);
  }), /request refused/u);
  assert.deepEqual(attempts, [`${root}/actions/jobs/200/rerun`]);
});

test('current fork PR can recover without trusting run.pull_requests or executing PR files', async () => {
  const pr = { state: 'open', base: { repo: { full_name: repository } }, head: { sha: source, repo: { full_name: 'contributor/fork' } } };
  for (const state of ['open', 'closed']) {
    const f = fixture({ run: { event: 'pull_request', head_branch: 'feature', head_repository: { full_name: 'contributor/fork' }, pull_requests: [] },
      pulls: [{ ...pr, state }] });
    assert.equal((await recoverRunnerAllocation(f.context, f.api)).action, state === 'open' ? 'rerun' : 'skip');
  }
  const f = fixture({ run: { event: 'pull_request' }, pulls: [{ ...pr, head: { ...pr.head, sha: 'b'.repeat(40) } }] });
  assert.equal((await recoverRunnerAllocation(f.context, f.api)).action, 'skip');
});

test('budgets, publication, ordinary cancellations, mixed real failures and unknown identities do not retry', async () => {
  for (const options of [
    { run: { run_attempt: 4 } }, { run: { event: 'workflow_dispatch' } },
    { run: { path: '.github/workflows/publish.yml' } }, { run: { status: 'in_progress' } },
    { run: { conclusion: 'success' } }, { run: { head_branch: 'other' } },
    { branchSha: 'b'.repeat(40) }, { annotations: [] },
    { jobs: [job({ steps: [{ conclusion: 'cancelled' }] })] },
    { jobs: [job(), job({ id: 201, name: 'contracts', conclusion: 'failure', runner_id: 1, steps: [{ conclusion: 'failure' }] })] },
    { jobs: [job({ name: 'validate', conclusion: 'failure', runner_id: 1, steps: [{ name: 'Set up job', conclusion: 'failure' }] })] },
    { newer: [run({ id: 101 })] }, { freshRun: { run_attempt: 2 } },
    { freshRun: { status: 'queued' } },
  ]) {
    const f = fixture(options);
    assert.equal((await recoverRunnerAllocation(f.context, f.api)).action, 'skip', JSON.stringify(options));
    assert.equal(f.calls.some(c => c.method === 'POST'), false);
  }
  for (const attempt of [2, 3]) {
    const f = fixture({ run: { run_attempt: attempt }, jobs: [job({ run_attempt: attempt })] });
    assert.equal((await recoverRunnerAllocation(f.context, f.api)).action, 'rerun');
  }
  const aggregate = fixture({ jobs: [job({ name: 'validate', conclusion: 'failure' })] });
  assert.equal((await recoverRunnerAllocation(aggregate.context, aggregate.api)).action, 'rerun');
});

test('current attempt jobs and annotations are paginated; missing/duplicate/foreign data fail closed', async () => {
  const f = fixture();
  const hundred = Array.from({ length: 100 }, (_, i) => job({ id: 300 + i, conclusion: 'success' }));
  const api: Api = async (route, method) => {
    if (route.includes('/attempts/')) return { total_count: 101, jobs: route.endsWith('page=1') ? hundred : [job()] };
    if (route.includes('/annotations?')) return route.endsWith('page=1') ? Array.from({ length: 100 }, () => ({ annotation_level: 'notice', message: 'notice' })) : [failure];
    return f.api(route, method);
  };
  assert.equal((await recoverRunnerAllocation(f.context, api)).action, 'rerun');
  for (const jobs of [[], [job(), job()], [job({ run_attempt: 2 })], [job({ run_id: 999 })]]) {
    const broken = fixture({ jobs });
    await assert.rejects(recoverRunnerAllocation(broken.context, broken.api));
    assert.equal(broken.calls.some(c => c.method === 'POST'), false);
  }
  const unavailable = fixture();
  await assert.rejects(recoverRunnerAllocation(unavailable.context, async route => {
    if (route.includes('/annotations')) throw new Error('annotations unavailable');
    return unavailable.api(route);
  }), /unavailable/u);
});

test('HTTP adapter is restricted to GitHub, refuses redirects/errors and accepts only targeted rerun 201', async () => {
  const seen: { url: string; options: RequestInit | undefined }[] = [];
  const fakeFetch: typeof fetch = async (input, options) => {
    seen.push({ url: String(input), options });
    return new Response(options?.method === 'POST' ? null : '{}', { status: options?.method === 'POST' ? 201 : 200 });
  };
  const api = githubApi('test-token', fakeFetch);
  assert.deepEqual(await api(`${root}/actions/runs/100`), {});
  await api(`${root}/actions/runs/100/rerun-failed-jobs`, 'POST');
  assert.equal(seen[0]?.url, `https://api.github.com${root}/actions/runs/100`);
  assert.equal(seen[0]?.options?.redirect, 'error');
  for (const route of ['https://foreign.invalid', '/repos/example/../other']) await assert.rejects(api(route));
  for (const status of [403, 429, 500, 200]) {
    await assert.rejects(githubApi('test-token', async () => new Response(null, { status }))(`${root}/actions/runs/100/rerun-failed-jobs`, 'POST'));
  }
});

test('workflow uses trusted default-branch code, minimal permissions and serialized recovery', () => {
  const workflow = parse(readFileSync('.github/workflows/recover-runner-allocation.yml', 'utf8')) as {
    on: { workflow_run: { workflows: string[]; types: string[] } };
    concurrency: { group: string; 'cancel-in-progress': boolean };
    jobs: { recover: { permissions: Record<string, string>; steps: { uses?: string; with?: Record<string, unknown>; run?: string }[] } };
  };
  assert.deepEqual(workflow.on.workflow_run, { workflows: ['Validate PCR library'], types: ['completed'] });
  assert.match(workflow.concurrency.group, /workflow_run.id/u);
  assert.equal(workflow.concurrency['cancel-in-progress'], false);
  const recovery = workflow.jobs.recover;
  assert.deepEqual(recovery.permissions, { contents: 'read', actions: 'write', checks: 'read', 'pull-requests': 'read' });
  assert.equal(recovery.steps[0]?.with?.ref, '${{ github.sha }}');
  assert.equal(recovery.steps[0]?.with?.['persist-credentials'], false);
  assert.deepEqual(recovery.steps.filter(s => s.run).map(s => s.run), ['node scripts/engineering/runner-recovery.ts']);
  assert.ok(!recovery.steps.some(s => /download-artifact|cache@/u.test(s.uses ?? '')));
  const event = parseRecoveryEvent({ action: 'completed', repository: { full_name: repository, default_branch: 'main' }, workflow_run: run() });
  assert.equal(event.repository, repository);
  for (const payload of [null, {}, { action: 'requested', repository: { full_name: repository } }]) assert.throws(() => parseRecoveryEvent(payload));
});
