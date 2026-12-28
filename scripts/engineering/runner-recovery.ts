import { appendFileSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const workflowPath = '.github/workflows/validate.yml';
const allocationMessages = new Set([
  'The job was not acquired by Runner of type hosted even after multiple attempts',
  'The job was not started because it repeatedly failed to be acquired (5 attempts).',
]);
type ObjectValue = Record<string, unknown>;
export type Api = (route: string, method?: 'GET' | 'POST') => Promise<unknown>;
export interface RecoveryEvent { repository: string; defaultBranch: string; run: ObjectValue }
export interface RecoveryResult { action: 'skip' | 'rerun'; reason: string; runId: number; attempt: number; jobIds: number[] }
function object(value: unknown): ObjectValue {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Invalid GitHub object.');
  return value as ObjectValue;
}
function string(value: unknown): string {
  if (typeof value !== 'string' || !value) throw new Error('Missing GitHub string.');
  return value;
}
function integer(value: unknown): number {
  if (!Number.isSafeInteger(value) || Number(value) < 1) throw new Error('Invalid GitHub ID or attempt.');
  return Number(value);
}
function array(value: unknown): unknown[] {
  if (!Array.isArray(value)) throw new Error('Missing GitHub array.');
  return value as unknown[];
}
function sha(value: unknown): string {
  const result = string(value);
  if (!/^[a-f0-9]{40}$/u.test(result)) throw new Error('Invalid source SHA.');
  return result;
}
export function parseRecoveryEvent(value: unknown): RecoveryEvent {
  const event = object(value), repository = object(event.repository);
  const name = string(repository.full_name);
  if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/u.test(name)) throw new Error('Invalid repository.');
  if (event.action !== 'completed') throw new Error('Expected completed workflow_run.');
  return { repository: name, defaultBranch: string(repository.default_branch), run: object(event.workflow_run) };
}

/** Platform-independent evidence: a queue notice or cancelled conclusion alone is insufficient. */
export function isAllocationFailure(job: ObjectValue, annotations: unknown[]): boolean {
  const evidence = annotations.map(object);
  return ['cancelled', 'failure'].includes(String(job.conclusion))
    && job.status === 'completed' && job.runner_id === 0 && job.runner_name === ''
    && array(job.steps).length === 0
    && !evidence.some(a => /canceling since|operation was cancel|cancel[le]*d by/iu.test(String(a.message)))
    && evidence.some(a => a.annotation_level === 'failure' && allocationMessages.has(String(a.message)));
}

async function list(api: Api, route: string, field?: string): Promise<ObjectValue[]> {
  const result: ObjectValue[] = [];
  for (let page = 1; page <= 20; page++) {
    const response = await api(`${route}${route.includes('?') ? '&' : '?'}per_page=100&page=${page}`);
    const items = array(field ? object(response)[field] : response).map(object);
    result.push(...items);
    if (field) {
      const total = object(response).total_count;
      if (!Number.isSafeInteger(total) || Number(total) < 0) throw new Error('Invalid pagination total.');
      if (result.length === total) return result;
      if (result.length > Number(total) || !items.length) throw new Error('Incomplete GitHub pagination.');
    } else if (items.length < 100) return result;
  }
  throw new Error('GitHub pagination exceeded recovery bound.');
}

function sameAttempt(run: ObjectValue, original: ObjectValue): boolean {
  return run.id === original.id && run.run_attempt === original.run_attempt
    && run.head_sha === original.head_sha && run.workflow_id === original.workflow_id
    && run.path === workflowPath && run.event === original.event && run.status === 'completed';
}

async function currentSource(api: Api, root: string, context: RecoveryEvent, run: ObjectValue): Promise<boolean> {
  const source = sha(run.head_sha);
  if (run.event === 'push') {
    if (run.head_branch !== context.defaultBranch || object(run.head_repository).full_name !== context.repository) return false;
    const branch = object(await api(`${root}/branches/${encodeURIComponent(context.defaultBranch)}`));
    return object(branch.commit).sha === source;
  }
  if (run.event !== 'pull_request') return false;
  // GitHub may return an empty workflow_run.pull_requests for fork PRs.
  const pulls = await list(api, `${root}/commits/${source}/pulls`);
  return pulls.some(pr => pr.state === 'open' && object(pr.head).sha === source
    && object(object(pr.base).repo).full_name === context.repository
    && object(object(pr.head).repo).full_name === object(run.head_repository).full_name);
}

// These jobs only feed the final gate. Other jobs may need measurements or
// web handoffs from a single attempt, so partial recovery cannot qualify them.
function supportsPartialRecovery(name: unknown): boolean {
  return typeof name === 'string'
    && /^(?:contracts|provider-importer|validate|(?:offline-distribution|sealed-distribution|sealed-web)(?: \([^()]+\))?)$/u.test(name);
}

/** Request only failed work and its dependents after fresh source and attempt checks. */
export async function recoverRunnerAllocation(context: RecoveryEvent, api: Api): Promise<RecoveryResult> {
  const original = context.run, runId = integer(original.id), attempt = integer(original.run_attempt);
  const result = (reason: string, jobIds: number[] = [], action: 'skip' | 'rerun' = 'skip'): RecoveryResult =>
    ({ action, reason, runId, attempt, jobIds });
  // Absolute attempt cap also counts manual reruns; no separate mutable retry counter.
  if (attempt >= 3) return result('attempt-limit');
  if (original.path !== workflowPath || !['push', 'pull_request'].includes(String(original.event))) return result('unsupported-workflow');
  const root = `/repos/${context.repository}`;
  let run = object(await api(`${root}/actions/runs/${runId}`));
  if (!sameAttempt(run, original) || !['failure', 'cancelled'].includes(String(run.conclusion))) return result('stale-or-successful-run');
  if (!await currentSource(api, root, context, run)) return result('superseded-or-closed-source');
  const jobs = await list(api, `${root}/actions/runs/${runId}/attempts/${attempt}/jobs`, 'jobs');
  if (!jobs.length || new Set(jobs.map(j => integer(j.id))).size !== jobs.length) throw new Error('Missing or duplicate jobs.');
  const confirmed: number[] = [];
  let requiresCompleteAttempt = false;
  for (const job of jobs) {
    if (job.run_id !== runId || job.run_attempt !== attempt || job.status !== 'completed') throw new Error('Foreign or incomplete job.');
    if (job.conclusion === 'success' || job.conclusion === 'skipped') continue;
    // Only the known final gate failure is derivative. Checkout, setup and
    // artifact-download failures in the aggregate are execution failures too.
    const failedSteps = array(job.steps).map(object).filter(step => step.conclusion === 'failure');
    if (job.name === 'validate' && job.conclusion === 'failure' && Number(job.runner_id) > 0
      && failedSteps.length === 1
      && failedSteps[0]?.name === 'Enforce the selected lane without hiding missing or failed jobs') continue;
    if (job.runner_id !== 0 || array(job.steps).length !== 0) return result('execution-failure-or-ordinary-cancellation');
    const annotations = await list(api, `${root}/check-runs/${integer(job.id)}/annotations`);
    if (!isAllocationFailure(job, annotations)) return result('unconfirmed-allocation-failure');
    confirmed.push(integer(job.id));
    if (!supportsPartialRecovery(job.name)) requiresCompleteAttempt = true;
  }
  if (!confirmed.length) return result('no-allocation-failure');
  if (requiresCompleteAttempt) return result('complete-attempt-required', confirmed);
  // A newer run for the same source must not compete with this recovery.
  const recent = object(await api(`${root}/actions/workflows/${integer(run.workflow_id)}/runs?event=${run.event}&branch=${encodeURIComponent(string(run.head_branch))}&per_page=100`));
  if (array(recent.workflow_runs).map(object).some(r => integer(r.id) > runId
    && object(r.head_repository).full_name === object(run.head_repository).full_name)) return result('newer-run');
  run = object(await api(`${root}/actions/runs/${runId}`));
  if (!sameAttempt(run, original) || !['failure', 'cancelled'].includes(String(run.conclusion))
    || !await currentSource(api, root, context, run)) return result('changed-before-rerun');
  // GitHub can report an unallocated runner as cancelled. Target a single
  // affected job by ID, and submit at most one request even for a matrix.
  const route = confirmed.length === 1
    ? `${root}/actions/jobs/${confirmed[0]}/rerun`
    : `${root}/actions/runs/${runId}/rerun-failed-jobs`;
  await api(route, 'POST');
  return result('confirmed-runner-allocation-failure', confirmed, 'rerun');
}

export function githubApi(token: string, fetcher: typeof fetch = fetch): Api {
  return async (route, method = 'GET') => {
    if (!route.startsWith('/repos/') || route.includes('..') || route.includes('://')) throw new Error('Invalid GitHub API route.');
    const response = await fetcher(`https://api.github.com${route}`, {
      method, redirect: 'error', signal: AbortSignal.timeout(30_000),
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
    });
    if (!response.ok) throw new Error(`GitHub recovery API returned ${response.status}; no automatic fallback.`);
    if (method === 'POST') {
      if (response.status !== 201) throw new Error('GitHub did not accept the targeted rerun.');
      return null;
    }
    return await response.json() as unknown;
  };
}
async function main(): Promise<void> {
  if (process.env.GITHUB_EVENT_NAME !== 'workflow_run') throw new Error('Only workflow_run is supported.');
  const context = parseRecoveryEvent(JSON.parse(readFileSync(string(process.env.GITHUB_EVENT_PATH), 'utf8')) as unknown);
  if (context.repository !== process.env.GITHUB_REPOSITORY) throw new Error('Repository mismatch.');
  const result = await recoverRunnerAllocation(context, githubApi(string(process.env.GH_TOKEN)));
  const message = `Runner allocation recovery: ${JSON.stringify(result)}\n`;
  console.log(message);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, message);
}
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch((error: unknown) => { console.error(error instanceof Error ? error.message : String(error)); process.exitCode = 1; });
}
