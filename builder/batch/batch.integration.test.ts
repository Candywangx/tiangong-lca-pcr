import { createHash } from 'node:crypto';
import { buildCoverageIndex } from '../scripts/build-catalog.ts';
import test, { type TestContext } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, realpathSync, symlinkSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { materialFixture, syncProjection } from '../lib/fixtures/checked-pcr.ts';
import { parseYaml } from '../../packages/pcr-core/src/yaml-lite.ts';
import { unknownField } from '../../packages/pcr-core/src/types.ts';
import { checkPcr } from '../lib/pcr-check.ts';
import { PCR_FILES, pcrBinding } from '../lib/pcr-check-receipt.ts';
import { FACTUAL_DIMENSIONS } from '../lib/factual-review.ts';
import { runBatch, batchStatus, batchStatusReport } from './commands.ts';
import { git } from './git.ts';
import { readLedger, saveLedger } from './store.ts';
import { attachWorktreeDependencies } from './dependencies.ts';
import type { BatchLedger, WaveTask } from './types.ts';
function put(root: string, file: string, content: string) { mkdirSync(path.dirname(path.join(root, file)), { recursive: true }); writeFileSync(path.join(root, file), content); }
function commit(root: string) { git(root, 'add', '.'); git(root, 'commit', '-qm', 'fixture'); }
const cli = fileURLToPath(new URL('../cli/batch.ts', import.meta.url));
const checks = ['aliases:build', 'catalog:build', 'validate'];
function nodeCommand(source: string) { return `node --input-type=module -e '${source.replaceAll("'", "'\\''")}'`; }
function setup(t: TestContext, count = 1, overrides: Record<string, string> = {}) {
  const f = materialFixture(t);
  const pcr = path.relative(f.root, f.pcrDir);
  const pcrId = unknownField(parseYaml(readFileSync(path.join(f.pcrDir, 'manifest.yaml'), 'utf8')), 'id');
  assert.equal(typeof pcrId, 'string');
  const tasks: WaveTask[] = Array.from({ length: count }, (_, i) => ({ task_id: i ? `baler-${i + 1}` : 'baler',
    pcr_path: pcr + (i ? `-fixture-${i + 1}` : ''), pcr_id: String(pcrId) + (i ? `-fixture-${i + 1}` : ''),
    cpc_codes: [String(44125 + i)], action: 'promote_legacy', mapping_type: 'narrower', rationale: 'Complete balers only', reuse_search: 'Existing retained baler identity found' }));
  for (const task of tasks.slice(1)) {
    for (const file of PCR_FILES) put(f.root, `${task.pcr_path}/${file}`, readFileSync(path.join(f.pcrDir, file), 'utf8').replaceAll(String(pcrId), task.pcr_id));
    syncProjection(path.join(f.root, task.pcr_path));
  }
  put(f.root, '.gitignore', 'state/\nnode_modules/\n');
  // Use the production coverage projector so another pack can read the newly accepted mapping.
  const moduleUrl = (relative: string) => new URL(relative + path.extname(fileURLToPath(import.meta.url)), import.meta.url).href;
  const catalog = `const {buildCoverageIndex}=await import(${JSON.stringify(moduleUrl('../scripts/build-catalog'))});
    const {parseYaml}=await import(${JSON.stringify(moduleUrl('../../packages/pcr-core/src/yaml-lite'))});
    const {createHash}=await import('node:crypto');
    const leaf=fs.readFileSync('classifications/systems/cpc/3.0/normalized/leaves.json','utf8');
    const mapping=fs.readFileSync('classifications/mappings/cpc-3.0-to-pcr.yaml','utf8');
    const digest=value=>'sha256:'+createHash('sha256').update(value).digest('hex');
    const manifests=${JSON.stringify(tasks.map(task => task.pcr_path))}.map(p=>({path:p,manifest:parseYaml(fs.readFileSync(p+'/manifest.yaml','utf8'))}));
    const result=buildCoverageIndex({leavesDocument:JSON.parse(leaf),mappingDocument:parseYaml(mapping),manifests,sourceHashes:{normalizedLeaves:digest(leaf),mapping:digest(mapping)}});
    if(result.issues.length)throw new Error(result.issues.join(';'));
    fs.writeFileSync('classifications/indexes/cpc-3.0-coverage.json',JSON.stringify(result.index));`;
  const scripts = Object.fromEntries([...checks, 'docs:build'].map(command => [command, nodeCommand(
    `import * as fs from 'node:fs';fs.mkdirSync('state',{recursive:true});fs.appendFileSync('state/checks.log',${JSON.stringify(command + '\n')});` +
    (command === 'catalog:build' ? catalog : '') + (overrides[command] ?? ''))]));
  put(f.root, 'package.json', JSON.stringify({ scripts }));
  put(f.root, 'classifications/mappings/cpc-3.0-to-pcr.yaml', 'schema_version: 2\nclassification_system: CPC\nclassification_version: "3.0"\nstatus: current\nmappings: []\n');
  const leaves = { classification_system: 'CPC', classification_version: '3.0', leaves: tasks.map(task => ({ code: task.cpc_codes[0]!, title: 'Balers', path_codes: ['4', '44', '441', '4412', task.cpc_codes[0]!], path_titles: ['Machines', 'Special', 'Farm', 'Harvest', 'Balers'] })) };
  const leafBytes = JSON.stringify(leaves);
  put(f.root, 'classifications/systems/cpc/3.0/normalized/leaves.json', leafBytes);
  const mapBytes = readFileSync(path.join(f.root, 'classifications/mappings/cpc-3.0-to-pcr.yaml'), 'utf8');
  const digest = (value: string) => 'sha256:' + createHash('sha256').update(value).digest('hex');
  const coverage = buildCoverageIndex({ leavesDocument: leaves, mappingDocument: parseYaml(mapBytes), manifests: [], sourceHashes: { normalizedLeaves: digest(leafBytes), mapping: digest(mapBytes) } });
  put(f.root, 'classifications/indexes/cpc-3.0-coverage.json', JSON.stringify(coverage.index));
  git(f.root, 'init', '-q'); git(f.root, 'config', 'user.name', 'Batch fixture'); git(f.root, 'config', 'user.email', 'fixture@example.invalid'); commit(f.root);
  const manifest = path.join(f.root, 'state/wave.json');
  put(f.root, 'state/wave.json', JSON.stringify({ schema_version: 1, batch_id: 'test-wave', classification_system: 'cpc', classification_version: '3.0',
    approved_by: 'controller', approved_at_utc: '2026-12-02T00:00:00.000Z', decision: 'Reviewed semantic baler family', tasks }));
  const options = { root: f.root, ledger: path.join(f.root, 'state/ledger.json'), manifest, slots: count };
  return { ...f, pcr, options, tasks };
}
function authorTask(f: ReturnType<typeof setup>, index = 0) {
  const task = f.tasks[index]!, slot = `author-${index + 1}`;
  const assigned = runBatch('assign', { ...f.options, task: task.task_id, slot, author: 'writer' });
  const author = assigned.slots[slot]!;
  const file = path.join(author, task.pcr_path, 'pcr.en-US.md'); writeFileSync(file, readFileSync(file, 'utf8') + '\n'); syncProjection(path.dirname(file)); commit(author);
  return { ...f, author, task: task.task_id, pcr: task.pcr_path };
}
function authored(t: TestContext) { const f = setup(t); runBatch('init', f.options); return authorTask(f); }
function stamps(f: ReturnType<typeof authorTask>) {
  const machine = path.join(f.root, `state/${f.task}-machine.json`), factual = path.join(f.root, `state/${f.task}-factual.json`);
  checkPcr({ root: f.author, pcr: f.pcr, strict: true, receiptOut: machine });
  writeFileSync(factual, JSON.stringify({ ...pcrBinding(f.author, f.pcr), schema_version: 1, kind: 'pcr-factual-review', author_id: 'writer', reviewer_id: 'peer', conclusion: 'pass',
    dimensions: FACTUAL_DIMENSIONS.map(id => ({ id, conclusion: 'pass', finding: 'Fixture reviewed scope', evidence: [{ pcr_pointer: 'measurement', source_ref: 'original', locator: 'page 4', observation: 'Same measured net mass basis' }] })) }));
  return { ...f.options, task: f.task, machine, factual };
}
function verifiedPack(t: TestContext, count = 2, overrides: Record<string, string> = {}) {
  const f = setup(t, count, overrides); runBatch('init', f.options);
  for (let i = 0; i < count; i++) runBatch('verify', stamps(authorTask(f, i)));
  return f;
}
function checkLog(ledger: BatchLedger) { return readFileSync(path.join(ledger.integration_worktree, 'state/checks.log'), 'utf8').trim().split('\n'); }
test('clean slot assignment, missing dual stamps, independent verify and serial real Git integration', t => {
  const f = authored(t), options = stamps(f);
  assert.throws(() => runBatch('integrate', { ...f.options, task: 'baler' }), /DUAL_STAMPS/);
  assert.throws(() => runBatch('verify', { ...options, factual: '/missing/review.json' }), /ENOENT/);
  assert.equal(readLedger(options.ledger).tasks[0]!.state, 'check_passed');
  assert.throws(() => runBatch('integrate', { ...f.options, task: 'baler' }), /DUAL_STAMPS/);
  const verified = runBatch('verify', options); assert.equal(verified.tasks[0]!.state, 'factual_passed');
  assert.match(batchStatus(verified, options.ledger), /batch:integrate -- --task baler/);
  const integrated = runBatch('integrate', { ...f.options, task: 'baler' });
  assert.equal(integrated.tasks[0]!.state, 'integrated'); assert.equal(git(integrated.integration_worktree, 'status', '--porcelain'), '');
  assert.equal(git(f.root, 'status', '--porcelain'), ''); assert.notEqual(git(f.root, 'rev-parse', 'HEAD'), integrated.baseline);
  assert.match(readFileSync(path.join(integrated.integration_worktree, 'classifications/mappings/cpc-3.0-to-pcr.yaml'), 'utf8'), /accepted/);
  assert.throws(() => runBatch('integrate', options), /DUAL_STAMPS/);
});
test('rejects dirty baseline, scope escape, same-author review and changed fingerprints', t => {
  const dirty = setup(t); put(dirty.root, 'unexpected', 'dirty'); assert.throws(() => runBatch('init', dirty.options), /DIRTY/);
  const f = authored(t), options = stamps(f);
  const review = JSON.parse(readFileSync(options.factual, 'utf8')) as Record<string, unknown>;
  writeFileSync(options.factual, JSON.stringify({ ...review, reviewer_id: 'writer' }));
  assert.throws(() => runBatch('verify', options), /INDEPENDENT/);
  writeFileSync(options.factual, JSON.stringify(review)); runBatch('verify', options);
  put(f.author, `${f.pcr}/pcr.zh-CN.md`, readFileSync(path.join(f.author, f.pcr, 'pcr.zh-CN.md'), 'utf8') + '\n');
  assert.match(batchStatus(readLedger(options.ledger), options.ledger), /STALE/);
  assert.throws(() => runBatch('verify', options), /DIRTY/); assert.equal(readLedger(options.ledger).tasks[0]!.state, 'authoring');
  commit(f.author); assert.throws(() => runBatch('verify', options), /STALE/);
  put(f.author, 'scope-escape.txt', 'outside four files'); commit(f.author); assert.throws(() => runBatch('verify', options), /SCOPE/);
});
test('hold records a blocker and cannot be integrated or reset by assign', t => {
  const f = authored(t);
  const held = runBatch('hold', { ...f.options, task: 'baler', reason: 'Narrower boundary evidence unresolved' });
  assert.equal(held.tasks[0]!.state, 'manual_review'); assert.match(batchStatus(held, f.options.ledger), /boundary evidence unresolved/);
  assert.throws(() => runBatch('assign', { ...f.options, task: 'baler', slot: 'author-1', author: 'writer' }), /NOT_QUEUED/);
  assert.throws(() => runBatch('integrate', { ...f.options, task: 'baler' }), /DUAL_STAMPS/);
  assert.equal(readLedger(f.options.ledger).tasks[0]!.reason, 'Narrower boundary evidence unresolved');
});
test('ledger lock fails closed and crash after qualified commit reconciles exact tree', t => {
  const f = authored(t), options = stamps(f); runBatch('verify', options);
  writeFileSync(`${options.ledger}.lock`, 'other writer');
  assert.throws(() => runBatch('hold', { ...options, reason: 'hold' }), /EEXIST/);
  // Remove only this test's simulated lock.
  execFileSync(process.execPath, ['-e', 'require("node:fs").unlinkSync(process.argv[1])', `${options.ledger}.lock`]);
  const before = readLedger(options.ledger);
  const done = runBatch('integrate', options);
  before.pending = { task_ids: ['baler'], base: before.baseline, tree: git(done.integration_worktree, 'rev-parse', 'HEAD^{tree}'), checks };
  saveLedger(options.ledger, before);
  const recovered = runBatch('integrate', options); assert.equal(recovered.baseline, done.baseline); assert.equal(recovered.tasks[0]!.state, 'integrated');
});
test('integration rechecks the author tree and revokes both stamps after an edit', t => {
  const f = authored(t), options = stamps(f); const verified = runBatch('verify', options);
  const baseline = git(verified.integration_worktree, 'rev-parse', 'HEAD');
  put(f.author, `${f.pcr}/pcr.zh-CN.md`, 'changed');
  assert.throws(() => runBatch('integrate', options), /DIRTY/);
  assert.equal(readLedger(options.ledger).tasks[0]!.state, 'authoring');
  assert.equal(git(verified.integration_worktree, 'rev-parse', 'HEAD'), baseline);
  assert.equal(git(verified.integration_worktree, 'status', '--porcelain'), '');
});
test('failed validation retains integration changes and never records an integration commit', t => {
  const f = setup(t);
  put(f.root, 'package.json', JSON.stringify({ scripts: { 'aliases:build': 'node -e "process.exit(0)"', 'catalog:build': 'node -e "process.exit(0)"', validate: 'node -e "process.exit(7)"' } })); commit(f.root);
  runBatch('init', f.options); const assigned = runBatch('assign', { ...f.options, task: 'baler', slot: 'author-1', author: 'writer' });
  const author = assigned.slots['author-1']!;
  const file = path.join(author, f.pcr, 'pcr.en-US.md'); writeFileSync(file, readFileSync(file, 'utf8') + '\n'); syncProjection(path.dirname(file)); commit(author);
  const options = stamps({ ...f, author, task: 'baler' }); runBatch('verify', options);
  assert.throws(() => runBatch('integrate', options), /QUALIFICATION_FAILED/);
  const failed = readLedger(options.ledger); assert.equal(failed.tasks[0]!.integration_commit, undefined);
  assert.match(failed.tasks[0]!.reason, /validate/); assert.ok(git(failed.integration_worktree, 'status', '--porcelain'));
  assert.equal(git(f.root, 'status', '--porcelain'), '');
});

test('default pack qualifies once, commits once and embeds authoritative public evidence for every task', t => {
  const f = verifiedPack(t), before = readLedger(f.options.ledger);
  const done = runBatch('integrate', f.options);
  assert.deepEqual(checkLog(done), checks);
  assert.equal(git(done.integration_worktree, 'rev-list', '--count', `${before.baseline}..HEAD`), '1');
  assert.equal(done.pending, undefined);
  for (const task of done.tasks) {
    assert.equal(task.state, 'integrated'); assert.equal(task.integration_commit, done.baseline);
    assert.deepEqual(task.integration_checks, checks); assert.deepEqual(task.integrated_binding, pcrBinding(done.integration_worktree, task.pcr_path));
    const adr = readFileSync(path.join(done.integration_worktree, `docs/adr/batch-test-wave-${task.task_id}.md`), 'utf8');
    const header = adr.match(/^---\n([\s\S]*?)\n---\n/u); assert.ok(header);
    assert.deepEqual(parseYaml(header[1]!), { title: `Accept batch test-wave ${task.task_id} CPC mapping`, docType: 'decision', scope: 'repo', status: 'accepted',
      authoritative: true, owner: 'tiangong-lca-pcr', language: 'en', lastReviewedAt: '2026-12-02' });
    assert.match(adr, /author_commit is a local isolated author-worktree source record and is not separately pushed to the remote/);
    assert.match(adr, /actual integrated file bytes/); assert.match(adr, /need not resolve on GitHub/);
    const embedded = JSON.parse(adr.match(/```json\n([\s\S]*?)\n```/u)![1]!) as unknown;
    assert.deepEqual(embedded, { machine: task.machine, factual: task.factual });
  }
  assert.equal(git(done.integration_worktree, 'status', '--porcelain'), '');
  const mapping = parseYaml(readFileSync(path.join(done.integration_worktree, 'classifications/mappings/cpc-3.0-to-pcr.yaml'), 'utf8'));
  assert.equal((unknownField(mapping, 'mappings') as unknown[]).length, 2);
});

test('new integration, fixed and lazy author worktrees attach loadable dependencies and stay Git-clean through integration', t => {
  const probe = `const {default:Ajv}=await import('ajv');const {parse}=await import('yaml');
    if(!new Ajv().validate({type:'object'},parse('fixture: true')))throw new Error('dependency probe failed');`;
  const f = setup(t, 2, { 'aliases:build': probe });
  attachWorktreeDependencies(path.resolve('.'), f.root);
  const initialized = runBatch('init', { ...f.options, slots: 1 });
  const first = authorTask(f, 0), lazy = authorTask(f, 1);
  for (const root of [initialized.integration_worktree, first.author, lazy.author]) {
    attachWorktreeDependencies(f.root, root); // Reattaching both directories must be harmless.
    for (const relative of ['node_modules', 'packages/pcr-docs/node_modules']) {
      const modules = path.join(root, relative);
      assert.ok(lstatSync(modules).isDirectory()); assert.equal(lstatSync(modules).isSymbolicLink(), false);
      for (const name of readdirSync(path.join(f.root, relative))) {
        assert.ok(lstatSync(path.join(modules, name)).isSymbolicLink(), name);
        assert.equal(realpathSync(path.join(modules, name)), realpathSync(path.join(f.root, relative, name)));
      }
    }
    execFileSync(process.execPath, ['--input-type=module', '-e', probe], { cwd: root, env: { ...process.env, NODE_PATH: '' } });
    execFileSync(process.execPath, ['-e', 'require("next/package.json");require("react/package.json")'],
      { cwd: path.join(root, 'packages/pcr-docs'), env: { ...process.env, NODE_PATH: '' } });
    assert.equal(git(root, 'status', '--porcelain', '--untracked-files=all'), '');
  }
  runBatch('verify', stamps(first)); runBatch('verify', stamps(lazy));
  const done = runBatch('integrate', f.options);
  assert.ok(done.tasks.every(task => task.state === 'integrated'));
  assert.equal(git(done.integration_worktree, 'status', '--porcelain', '--untracked-files=all'), '');
  assert.deepEqual(checkLog(done), checks);
});

test('dependency attachment is optional, idempotent and never replaces existing entries or top-level symlinks', t => {
  const f = setup(t), target = path.join(f.root, 'state/dependency-target'); mkdirSync(target, { recursive: true });
  attachWorktreeDependencies(f.root, target); assert.equal(existsSync(path.join(target, 'node_modules')), false);
  put(f.root, 'node_modules', 'not a directory'); attachWorktreeDependencies(f.root, target);
  assert.equal(existsSync(path.join(target, 'node_modules')), false);
  // A separate fixture provides the installed source; the non-directory fixture remains untouched.
  const installed = setup(t); put(installed.root, 'node_modules/kept', 'source bytes'); put(target, 'node_modules/kept', 'existing local bytes');
  put(installed.root, 'node_modules/new-entry', 'new source bytes');
  attachWorktreeDependencies(installed.root, target); attachWorktreeDependencies(installed.root, target);
  assert.equal(readFileSync(path.join(target, 'node_modules/kept'), 'utf8'), 'existing local bytes');
  assert.ok(lstatSync(path.join(target, 'node_modules/new-entry')).isSymbolicLink());
  const unsafe = path.join(f.root, 'state/top-level-link'); mkdirSync(unsafe);
  symlinkSync(path.join(installed.root, 'node_modules'), path.join(unsafe, 'node_modules'), process.platform === 'win32' ? 'junction' : 'dir');
  assert.throws(() => attachWorktreeDependencies(installed.root, unsafe), /DEPENDENCY_DIRECTORY_REQUIRED/);
  assert.equal(readFileSync(path.join(installed.root, 'node_modules/kept'), 'utf8'), 'source bytes');
});

test('nested docs dependencies attach independently of root dependencies and preserve existing children', t => {
  const source = setup(t), target = setup(t), relative = 'packages/pcr-docs/node_modules';
  put(source.root, `${relative}/kept`, 'source bytes'); put(target.root, `${relative}/kept`, 'existing docs bytes');
  put(source.root, `${relative}/fixture-package/package.json`, JSON.stringify({ name: 'fixture-package', version: '1.0.0' }));
  attachWorktreeDependencies(source.root, target.root); attachWorktreeDependencies(source.root, target.root);
  assert.equal(existsSync(path.join(target.root, 'node_modules')), false);
  assert.ok(lstatSync(path.join(target.root, relative)).isDirectory());
  assert.equal(readFileSync(path.join(target.root, relative, 'kept'), 'utf8'), 'existing docs bytes');
  assert.ok(lstatSync(path.join(target.root, relative, 'fixture-package')).isSymbolicLink());
  execFileSync(process.execPath, ['-e', 'require("fixture-package/package.json")'], { cwd: path.join(target.root, 'packages/pcr-docs'), env: { ...process.env, NODE_PATH: '' } });
  assert.equal(git(target.root, 'status', '--porcelain', '--untracked-files=all'), '');
});

test('actual npm major mismatch fails before any integration writes or qualification commands', t => {
  const f = setup(t);
  const filename = path.join(f.root, 'package.json');
  const pkg = JSON.parse(readFileSync(filename, 'utf8')) as Record<string, unknown>;
  put(f.root, 'package.json', JSON.stringify({ ...pkg, packageManager: 'npm@999.0.0' })); commit(f.root);
  runBatch('init', f.options); runBatch('verify', stamps(authorTask(f)));
  const before = readLedger(f.options.ledger), started = Date.now();
  assert.throws(() => runBatch('integrate', f.options), /BATCH_NPM_VERSION_MISMATCH: requires npm 999.*actual npm/);
  assert.ok(Date.now() - started < 5_000, 'Must fail quickly, before expensive qualification');
  const after = readLedger(f.options.ledger);
  assert.equal(after.baseline, before.baseline); assert.equal(after.pending, undefined);
  assert.equal(after.tasks[0]!.state, 'factual_passed');
  assert.equal(git(after.integration_worktree, 'rev-parse', 'HEAD'), before.baseline);
  assert.equal(git(after.integration_worktree, 'status', '--porcelain', '--untracked-files=all'), '');
  assert.equal(existsSync(path.join(after.integration_worktree, 'state/checks.log')), false);
  assert.equal(existsSync(path.join(after.integration_worktree, 'docs/adr/batch-test-wave-baler.md')), false);
});

test('matching actual npm major permits the pack and still runs qualification once', t => {
  const f = setup(t), filename = path.join(f.root, 'package.json');
  const pkg = JSON.parse(readFileSync(filename, 'utf8')) as Record<string, unknown>;
  const version = execFileSync('npm', ['--version'], { encoding: 'utf8' }).trim();
  put(f.root, 'package.json', JSON.stringify({ ...pkg, packageManager: `npm@${version}` })); commit(f.root);
  runBatch('init', f.options); runBatch('verify', stamps(authorTask(f)));
  const done = runBatch('integrate', f.options);
  assert.equal(done.tasks[0]!.state, 'integrated'); assert.deepEqual(checkLog(done), checks);
});

test('CLI explicit tasks use manifest order, with-docs runs once, and max-tasks seals the smaller remainder', t => {
  const f = verifiedPack(t, 3);
  const invoke = (args: string[]) => {
    const result = spawnSync(process.execPath, [cli, 'integrate', '--root', f.root, '--ledger', f.options.ledger, '--format', 'json', ...args], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr); return JSON.parse(result.stdout) as BatchLedger;
  };
  const first = invoke(['--tasks', 'baler-3,baler', '--with-docs']);
  assert.deepEqual(first.tasks.map(task => task.state), ['integrated', 'factual_passed', 'integrated']);
  assert.deepEqual(checkLog(first), [...checks, 'docs:build']);
  assert.match(git(first.integration_worktree, 'log', '-1', '--format=%s'), /: baler, baler-3$/);
  assert.match(batchStatus(first, f.options.ledger), /Checks baler: aliases:build -> catalog:build -> validate -> docs:build/);
  const last = invoke(['--max-tasks', '12']);
  assert.ok(last.tasks.every(task => task.state === 'integrated'));
  assert.notEqual(first.baseline, last.baseline);
  assert.deepEqual(checkLog(last), [...checks, 'docs:build', ...checks]);
  assert.equal(git(last.integration_worktree, 'rev-parse', 'HEAD^'), first.baseline);
});

test('max-tasks takes only the first N eligible tasks in the frozen manifest', t => {
  const f = verifiedPack(t, 3);
  const ledger = readLedger(f.options.ledger); ledger.tasks.reverse(); saveLedger(f.options.ledger, ledger);
  const done = runBatch('integrate', { ...f.options, maxTasks: 2 });
  assert.deepEqual(done.tasks.filter(task => task.state === 'integrated').map(task => task.task_id).sort(), ['baler', 'baler-2']);
  assert.equal(done.tasks.find(task => task.task_id === 'baler-3')!.state, 'factual_passed');
  assert.deepEqual(checkLog(done), checks);
});

test('multi-task pending recovery reconciles the entire committed tree and original docs checks without rerunning', t => {
  const f = verifiedPack(t), before = readLedger(f.options.ledger);
  const done = runBatch('integrate', { ...f.options, withDocs: true });
  before.pending = { task_ids: ['baler', 'baler-2'], base: before.baseline, tree: git(done.integration_worktree, 'rev-parse', 'HEAD^{tree}'), checks: [...checks, 'docs:build'] };
  saveLedger(f.options.ledger, before);
  for (const selector of [{ task: 'baler' }, { tasks: ['baler-2'] }, { maxTasks: 1 }])
    assert.throws(() => runBatch('integrate', { ...f.options, ...selector }), /complete recorded task_ids/);
  assert.throws(() => runBatch('verify', { ...f.options, task: 'baler' }), /PENDING_INTEGRATION/);
  const wrongTree = structuredClone(before); wrongTree.pending!.tree = 'a'.repeat(40); saveLedger(f.options.ledger, wrongTree);
  assert.throws(() => runBatch('integrate', f.options), /PENDING_TREE/);
  saveLedger(f.options.ledger, before);
  const recovered = runBatch('integrate', f.options);
  assert.equal(recovered.baseline, done.baseline); assert.equal(recovered.pending, undefined);
  assert.ok(recovered.tasks.every(task => task.state === 'integrated' && task.integration_commit === done.baseline));
  assert.ok(recovered.tasks.every(task => task.integration_checks?.includes('docs:build')));
  assert.deepEqual(checkLog(recovered), [...checks, 'docs:build']);
});

test('previous singleton pending format remains recoverable but cannot gain unperformed docs qualification', t => {
  const f = verifiedPack(t, 1), before = readLedger(f.options.ledger);
  const done = runBatch('integrate', f.options);
  const legacy = { ...before, pending: { task_id: 'baler', base: before.baseline, tree: git(done.integration_worktree, 'rev-parse', 'HEAD^{tree}'), checks } };
  writeFileSync(f.options.ledger, JSON.stringify(legacy));
  assert.deepEqual(readLedger(f.options.ledger).pending!.task_ids, ['baler']);
  assert.throws(() => runBatch('integrate', { ...f.options, withDocs: true }), /PENDING_CHECKS/);
  assert.deepEqual(JSON.parse(readFileSync(f.options.ledger, 'utf8')) as unknown, legacy);
  const recovered = runBatch('integrate', f.options);
  assert.equal(recovered.baseline, done.baseline); assert.deepEqual(recovered.tasks[0]!.integration_checks, checks);
  assert.deepEqual(checkLog(recovered), checks);
});

test('all source stamps and commits are preflighted before any pack file is installed', t => {
  const f = verifiedPack(t), original = readLedger(f.options.ledger);
  const bad = original.tasks[1]!;
  const cases: Array<(ledger: BatchLedger) => void> = [
    ledger => { ledger.tasks[1]!.machine!.files['pcr.en-US.md'] = 'a'.repeat(64); },
    ledger => { ledger.tasks[1]!.factual!.reviewer_id = 'writer'; },
    ledger => { ledger.tasks[1]!.author_commit = original.baseline; },
    ledger => { ledger.tasks[1]!.base_commit = bad.author_commit!; },
    ledger => { ledger.tasks[1]!.machine!.commit_sha = original.baseline; },
  ];
  for (const corrupt of cases) {
    const ledger = structuredClone(original); corrupt(ledger); saveLedger(f.options.ledger, ledger);
    assert.throws(() => runBatch('integrate', f.options));
    assert.equal(git(ledger.integration_worktree, 'status', '--porcelain'), '');
    assert.equal(git(ledger.integration_worktree, 'rev-parse', 'HEAD'), ledger.baseline);
    assert.equal(existsSync(path.join(ledger.integration_worktree, 'state/checks.log')), false);
  }
});

test('packed qualification failure preserves every task and dirty tree without committing', t => {
  const f = verifiedPack(t, 2, { 'docs:build': 'process.exit(7);' }), before = readLedger(f.options.ledger);
  assert.throws(() => runBatch('integrate', { ...f.options, withDocs: true }), /QUALIFICATION_FAILED: docs:build/);
  const failed = readLedger(f.options.ledger);
  assert.ok(failed.tasks.every(task => task.state === 'factual_passed' && !task.integration_commit && task.reason.includes('docs:build')));
  assert.equal(failed.pending, undefined); assert.equal(failed.baseline, before.baseline);
  assert.equal(git(failed.integration_worktree, 'rev-parse', 'HEAD'), before.baseline);
  assert.ok(git(failed.integration_worktree, 'status', '--porcelain')); assert.deepEqual(checkLog(failed), [...checks, 'docs:build']);
  for (const task of failed.tasks) assert.ok(existsSync(path.join(failed.integration_worktree, `docs/adr/batch-test-wave-${task.task_id}.md`)));
});

test('source drift during qualification revokes the changed task and never advances the pack', t => {
  const f = verifiedPack(t, 2, { validate: "fs.appendFileSync('../author-2/" +
    'library/pcrs/metal-products-machinery-and-equipment/special-purpose-machinery/straw-or-fodder-balers-including-pickup-balers-fixture-2/pcr.en-US.md' + "','\\n');" });
  const before = readLedger(f.options.ledger);
  assert.throws(() => runBatch('integrate', f.options), /DIRTY_WORKTREE/);
  const failed = readLedger(f.options.ledger);
  assert.equal(failed.tasks[1]!.state, 'authoring'); assert.equal(failed.tasks[1]!.machine, undefined);
  assert.equal(failed.tasks[0]!.state, 'factual_passed'); assert.equal(failed.baseline, before.baseline);
  assert.equal(failed.pending, undefined); assert.deepEqual(checkLog(failed), checks);
});

test('qualification rejects an out-of-scope artifact or a changed ADR within the allowed file set', t => {
  for (const [overrides, message] of [
    [{ 'aliases:build': "fs.writeFileSync('unexpected.txt','outside controlled paths');" }, /INTEGRATION_SCOPE/],
    [{ validate: "fs.appendFileSync('docs/adr/batch-test-wave-baler.md','altered after checks');" }, /QUALIFIED_TREE_CHANGED/],
  ] as const) {
    const f = verifiedPack(t, 2, overrides), before = readLedger(f.options.ledger);
    assert.throws(() => runBatch('integrate', f.options), message);
    const failed = readLedger(f.options.ledger);
    assert.ok(failed.tasks.every(task => task.state === 'factual_passed' && !task.integration_commit));
    assert.equal(failed.baseline, before.baseline); assert.equal(failed.pending, undefined);
    assert.equal(git(failed.integration_worktree, 'rev-parse', 'HEAD'), before.baseline);
    assert.ok(git(failed.integration_worktree, 'status', '--porcelain'));
  }
});

test('status reconciles the frozen total and held CPC reasons in human and JSON output', t => {
  const f = setup(t, 6); runBatch('init', f.options);
  for (const i of [0, 1]) runBatch('verify', stamps(authorTask(f, i)));
  runBatch('integrate', { ...f.options, task: 'baler' }); authorTask(f, 2);
  const partial = stamps(authorTask(f, 3));
  assert.throws(() => runBatch('verify', { ...partial, factual: '/missing/review.json' }), /ENOENT/);
  const held = runBatch('hold', { ...f.options, task: 'baler-6', reason: 'Narrower scope needs original evidence' });
  const report = batchStatusReport(held, f.options.ledger);
  assert.deepEqual(report.delivery, { frozen_total: 6, integrated: 1, eligible: 1, in_progress: 2, queued: 1, held: 1, accounted: 6, unreconciled: 0, balanced: true });
  assert.deepEqual(report.held, [{ task_id: 'baler-6', cpc_codes: ['44130'], reason: 'Narrower scope needs original evidence' }]);
  assert.match(batchStatus(held, f.options.ledger), /frozen_total=6 = integrated=1 \+ eligible=1 \+ in_progress=2 \+ queued=1 \+ held=1/);
  assert.match(batchStatus(held, f.options.ledger), /baler-6 \| 44130 \| Narrower scope needs original evidence/);
  const result = spawnSync(process.execPath, [cli, 'status', '--ledger', f.options.ledger, '--format', 'json'], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual((JSON.parse(result.stdout) as { summary: unknown }).summary, report);
  put(held.slots['author-2']!, `${f.tasks[1]!.pcr_path}/pcr.zh-CN.md`, 'stale');
  const stale = batchStatusReport(held, f.options.ledger);
  assert.equal(stale.delivery.frozen_total, 6); assert.equal(stale.delivery.eligible, 0);
  assert.equal(stale.delivery.balanced, false); assert.equal(stale.delivery.unreconciled, 1);
  assert.equal(stale.stale[0]!.task_id, 'baler-2'); assert.match(batchStatus(held, f.options.ledger), /UNBALANCED/);
});
