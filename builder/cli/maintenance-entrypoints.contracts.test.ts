import test, { type TestContext } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const scaffoldCli = fileURLToPath(new URL('../scripts/scaffold-leaf-pcrs.ts', import.meta.url));
function run(script: string, args: string[], cwd: string) {
  const result = spawnSync(process.execPath, [script, ...args], { cwd, encoding: 'utf8', timeout: 30_000, maxBuffer: 2 * 1024 * 1024 });
  assert.equal(result.error, undefined);
  assert.equal(result.signal, null);
  return result;
}
function fileTree(directory: string): Record<string, string> {
  const entries: Record<string, string> = {};
  for (const entry of readdirSync(directory, { recursive: true, withFileTypes: true })) {
    const absolute = path.join(entry.parentPath, entry.name);
    const relative = path.relative(directory, absolute).split(path.sep).join('/');
    entries[relative] = entry.isDirectory() ? 'directory' : createHash('sha256').update(readFileSync(absolute)).digest('hex');
  }
  return entries;
}
function fixture(t: TestContext) {
  const base = mkdtempSync(path.join(realpathSync(tmpdir()), 'pcr-maintenance-cli-'));
  t.after(() => rmSync(base, { recursive: true, force: true }));
  const project = path.join(base, 'project');
  mkdirSync(project);
  return { base, project };
}

test('scaffold compatibility wrapper warns and protects accepted-only mappings before mutation', t => {
  const f = fixture(t); const before = fileTree(f.base);
  const help = run(scaffoldCli, ['--help'], f.project);
  assert.equal(help.status, 0); assert.match(help.stderr, /Compatibility warning/); assert.match(help.stdout, /Creates no PCR records/);
  assert.deepEqual(fileTree(f.base), before);
  const noOptIn = run(scaffoldCli, ['--root', f.project, '--source', path.join(root, 'builder/fixtures/cpc-structure.sample.csv')], f.project);
  assert.equal(noOptIn.status, 1); assert.match(noOptIn.stderr, /requires --legacy-scaffolds/);
  assert.deepEqual(fileTree(f.base), before);
  const mapping = path.join(f.project, 'classifications/mappings/cpc-3.0-to-pcr.yaml'); mkdirSync(path.dirname(mapping), { recursive: true });
  writeFileSync(mapping, 'schema_version: 2\nclassification_system: CPC\nclassification_version: "3.0"\nstatus: current\nmappings: []\n');
  const protectedBefore = fileTree(f.base);
  const protectedResult = run(scaffoldCli, ['--root', f.project, '--source', path.join(root, 'builder/fixtures/cpc-structure.sample.csv'), '--legacy-scaffolds'], f.project);
  assert.equal(protectedResult.status, 1); assert.match(protectedResult.stderr, /Compatibility warning/); assert.match(protectedResult.stderr, /accepted-only/);
  assert.deepEqual(fileTree(f.base), protectedBefore, 'Current mapping, classification artifacts and PCR source remain byte-exact');
});
