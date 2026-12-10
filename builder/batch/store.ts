import { closeSync, constants, existsSync, fstatSync, fsyncSync, lstatSync, mkdirSync, openSync, readFileSync, realpathSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import { isUnknownRecord } from '../../packages/pcr-core/src/types.ts';
import { assertBuilderContract } from '../lib/schema-contracts.ts';
import type { BatchLedger, BatchManifest } from './types.ts';

export function readJson(file: string): unknown {
  const fd = openSync(file, constants.O_RDONLY | constants.O_NOFOLLOW);
  try { if (!fstatSync(fd).isFile()) throw new Error('Expected regular JSON file'); return JSON.parse(readFileSync(fd, 'utf8')) as unknown; }
  finally { closeSync(fd); }
}
export function readManifest(file: string): BatchManifest {
  const value = readJson(file); assertBuilderContract('batch-manifest.schema.json', value);
  const manifest = value as BatchManifest;
  if (new Date(manifest.approved_at_utc).toISOString() !== manifest.approved_at_utc) throw new Error('Approval requires canonical UTC with milliseconds');
  for (const key of ['task_id', 'pcr_path', 'pcr_id'] as const)
    if (new Set(manifest.tasks.map(t => t[key])).size !== manifest.tasks.length) throw new Error(`Duplicate task ${key}`);
  return manifest;
}
export function readLedger(file: string): BatchLedger {
  const value = readJson(file);
  // Preserve recovery of the previous one-task pending format; writes always use task_ids.
  if (isUnknownRecord(value) && isUnknownRecord(value.pending) && Object.hasOwn(value.pending, 'task_id') && !Object.hasOwn(value.pending, 'task_ids')) {
    const { task_id, ...pending } = value.pending; value.pending = { ...pending, task_ids: [task_id] };
  }
  assertBuilderContract('batch-ledger.schema.json', value);
  return value as BatchLedger;
}
export function saveLedger(file: string, value: BatchLedger): void {
  assertBuilderContract('batch-ledger.schema.json', value);
  const temp = `${file}.${randomUUID()}.tmp`;
  const fd = openSync(temp, 'wx', 0o600);
  try { writeFileSync(fd, JSON.stringify(value, null, 2) + '\n'); fsyncSync(fd); } finally { closeSync(fd); }
  try { renameSync(temp, file); } finally { rmSync(temp, { force: true }); }
}
/** A single short-lived controller lock, no polling, daemon, or stale-lock takeover. */
export function withLedger<T>(file: string, action: () => T): T {
  file = path.resolve(file);
  const dir = path.dirname(file);
  mkdirSync(dir, { recursive: true });
  if (realpathSync(dir) !== dir || (existsSync(file) && lstatSync(file).isSymbolicLink())) throw new Error('Ledger paths must not contain symlinks');
  const lock = `${file}.lock`;
  const fd = openSync(lock, 'wx', 0o600);
  try { writeFileSync(fd, JSON.stringify({ pid: process.pid })); return action(); }
  finally { closeSync(fd); rmSync(lock); }
}
