import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const cli = fileURLToPath(new URL('./batch.ts', import.meta.url));
test('batch commands expose no-write help and fail invalid arguments with empty stdout', () => {
  for (const command of ['init', 'assign', 'verify', 'hold', 'status', 'integrate']) {
    const result = spawnSync(process.execPath, [cli, command, '--help'], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr); assert.match(result.stdout, /No background execution/);
    if (command === 'integrate') for (const option of ['--tasks', '--max-tasks', '--with-docs']) assert.ok(result.stdout.includes(option));
  }
  for (const args of [['unknown'], ['status'], ['init', '--ledger', '/unused', '--slots', '-1'], ['status', '--unknown'], ['assign', '--ledger', '/unused', '--format', 'xml']]) {
    const result = spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8' });
    assert.equal(result.status, 1); assert.equal(result.stdout, ''); assert.equal((JSON.parse(result.stderr) as { code: string }).code, 'PCR_BATCH_FAILED');
  }
});
test('integrate rejects malformed or competing pack selectors before reading a ledger', () => {
  for (const args of [['--task', 'a', '--tasks', 'b'], ['--tasks', 'a', '--max-tasks', '2'], ['--task', 'a', '--max-tasks', '2'],
    ['--tasks', 'a,a'], ['--tasks', 'a,,b'], ['--tasks', ''], ['--max-tasks', '0'], ['--max-tasks=-2'], ['--max-tasks', '1.5'], ['--max-tasks', 'NaN']]) {
    const result = spawnSync(process.execPath, [cli, 'integrate', '--ledger', '/missing-batch-ledger/ledger.json', ...args], { encoding: 'utf8' });
    assert.equal(result.status, 1); assert.equal(result.stdout, '');
    const failure = JSON.parse(result.stderr) as { code: string; message: string };
    assert.equal(failure.code, 'PCR_BATCH_FAILED'); assert.match(failure.message, /Choose only one|--tasks requires|--max-tasks must/);
  }
  const unsupported = spawnSync(process.execPath, [cli, 'status', '--ledger', '/unused', '--with-docs'], { encoding: 'utf8' });
  assert.equal(unsupported.status, 1); assert.equal(unsupported.stdout, ''); assert.match(unsupported.stderr, /Unknown option/);
});
