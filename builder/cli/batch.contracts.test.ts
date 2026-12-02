import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const cli = fileURLToPath(new URL('./batch.ts', import.meta.url));
test('batch commands expose no-write help and fail invalid arguments with empty stdout', () => {
  for (const command of ['init', 'assign', 'verify', 'hold', 'status', 'integrate']) {
    const result = spawnSync(process.execPath, [cli, command, '--help'], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr); assert.match(result.stdout, /No background execution/);
  }
  for (const args of [['unknown'], ['status'], ['init', '--ledger', '/unused', '--slots', '-1'], ['status', '--unknown'], ['assign', '--ledger', '/unused', '--format', 'xml']]) {
    const result = spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8' });
    assert.equal(result.status, 1); assert.equal(result.stdout, ''); assert.equal((JSON.parse(result.stderr) as { code: string }).code, 'PCR_BATCH_FAILED');
  }
});
