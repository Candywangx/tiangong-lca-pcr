import { parseArgs } from 'node:util';
import { errorMessage } from '../../packages/pcr-core/src/types.ts';
import { batchStatus, batchStatusReport, runBatch, type BatchOptions } from '../batch/commands.ts';
const HELP = `PCR batch ledger: the main chat AI is the controller. No background execution.

Commands: init | assign | verify | hold | status | integrate
All commands require --ledger <absolute ledger.json>; --root defaults to cwd.
init: --manifest <reviewed wave.json> [--baseline <commit>] [--slots <0..32>]
assign: --task <id> --slot author-N --author <independent author identity>
verify: --task <id> --machine <receipt.json> --factual <review.json>
        [--tiangong-cli <path>] [--materials-root <dir>]
hold: --task <id> --reason <boundary or evidence issue>
status: [--format human|json]
integrate: [--task <id> | --tasks <id1,id2,...> | --max-tasks <N>] [--with-docs]
           Defaults to all eligible tasks; one pack in manifest order, one commit.
           --max-tasks takes up to N eligible tasks, including a smaller final pack.

Init creates an owned clean integration branch; assign uses owned clean author worktrees.
Assign also requires the recorded slot HEAD; untracked author commits are preserved and block reuse.
New worktrees attach root and docs dependencies inside real ignored node_modules directories.
Create/promote tasks require --strict --verify-uuids --check-materials receipts; map_existing requires strict.
Verify reruns the selected checks and requires independent factual pass on the same exact four files.
Integration runs aliases:build, catalog:build and validate once per pack.
--with-docs builds a pinned detached candidate; only passing unchanged bytes advance the integration branch.
Status reports the frozen wave total, delivered/eligible/in-progress/queued/held balance and held CPC reasons.
Failure retains its tree and reason. Pending recovery finishes candidate docs checks before advancing the whole pack.
No command publishes, pushes, opens a PR, changes methodology status or resumes a held task.
`;
try {
  const argv = process.argv.slice(2);
  if (!argv.length || argv.includes('--help') || argv.includes('-h')) process.stdout.write(HELP);
  else {
    const command = argv.shift()!;
    const common = ['ledger', 'root', 'format'];
    const values: Record<string, string[]> = { init: ['manifest', 'baseline', 'slots'], assign: ['task', 'slot', 'author'],
      verify: ['task', 'machine', 'factual', 'tiangong-cli', 'materials-root'], hold: ['task', 'reason'], status: [], integrate: ['task', 'tasks', 'max-tasks'] };
    const allowed = values[command]; if (!allowed) throw new Error(`Unknown batch command: ${command}`);
    const { values: parsed } = parseArgs({ args: argv, options: {
      ...Object.fromEntries([...common, ...allowed].map(key => [key, { type: 'string' as const }])),
      ...(command === 'integrate' ? { 'with-docs': { type: 'boolean' as const } } : {}),
    } });
    const v = Object.fromEntries(Object.entries(parsed).filter((entry): entry is [string, string] => typeof entry[1] === 'string'));
    if (!v.ledger) throw new Error('--ledger is required');
    if (v.format && !['human', 'json'].includes(v.format)) throw new Error('--format must be human or json');
    const slots = v.slots === undefined ? undefined : Number(v.slots);
    if (slots !== undefined && (!Number.isInteger(slots) || slots < 0 || slots > 32)) throw new Error('--slots must be 0..32');
    const options: BatchOptions = { root: v.root ?? process.cwd(), ledger: v.ledger };
    for (const key of ['manifest', 'baseline', 'task', 'slot', 'author', 'machine', 'factual', 'reason'] as const) if (v[key] !== undefined) options[key] = v[key];
    if (slots !== undefined) options.slots = slots;
    if (v['tiangong-cli']) options.tiangongCli = v['tiangong-cli'];
    if (v['materials-root']) options.materialsRoot = v['materials-root'];
    if (v.tasks !== undefined) options.tasks = v.tasks.split(',').map(id => id.trim());
    if (v['max-tasks'] !== undefined) options.maxTasks = Number(v['max-tasks']);
    if (parsed['with-docs'] === true) options.withDocs = true;
    const ledger = runBatch(command, options);
    process.stdout.write((v.format === 'json' ? JSON.stringify(command === 'status' ? { ledger, summary: batchStatusReport(ledger, options.ledger) } : ledger, null, 2) : batchStatus(ledger, options.ledger)) + '\n');
  }
} catch (error) {
  process.stderr.write(JSON.stringify({ ok: false, code: 'PCR_BATCH_FAILED', message: errorMessage(error) }) + '\n'); process.exitCode = 1;
}
