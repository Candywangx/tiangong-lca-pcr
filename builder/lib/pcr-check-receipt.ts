import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { constants, openSync, closeSync, fstatSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { resolvePcrWorkspacePaths } from './pcr-paths.ts';
import { assertBuilderContract } from './schema-contracts.ts';

export const PCR_FILES = ['manifest.yaml', 'pcr.en-US.md', 'pcr.zh-CN.md', 'structured.yaml'] as const;
export type FileHashes = Record<typeof PCR_FILES[number], string>;
export interface PcrBinding { pcr_path: string; workspace: 'current' | 'revision'; files: FileHashes }
export interface MachineReceipt extends PcrBinding {
  schema_version: 1; kind: 'pcr-machine-check'; options: { strict: boolean; verify_uuids: boolean; check_materials: boolean };
  commit_sha?: string;
}
export function pcrBinding(root: string, pcr: unknown, workspace: unknown = 'current'): PcrBinding {
  const paths = resolvePcrWorkspacePaths({ root: path.resolve(root), pcr, workspace });
  const files = {} as FileHashes;
  for (const name of PCR_FILES) {
    const file = name === 'manifest.yaml' ? paths.manifestPath : path.join(paths.workspaceDir, name);
    const fd = openSync(file, constants.O_RDONLY | constants.O_NOFOLLOW);
    try {
      if (!fstatSync(fd).isFile()) throw new Error('PCR evidence must be regular files');
      files[name] = createHash('sha256').update(readFileSync(fd)).digest('hex');
    } finally { closeSync(fd); }
  }
  return { pcr_path: `library/pcrs/${paths.relativePcrPath}`, workspace: paths.workspace, files };
}
export function assertBinding(actual: PcrBinding, expected: PcrBinding): void {
  if (actual.pcr_path !== expected.pcr_path || actual.workspace !== expected.workspace ||
    PCR_FILES.some(file => actual.files[file] !== expected.files[file])) throw new Error('PCR_RECEIPT_STALE: PCR path/workspace/four-file hashes differ');
}
export function verifyMachineReceipt(value: unknown, binding: PcrBinding, requireStrict = false): MachineReceipt {
  assertBuilderContract('pcr-machine-receipt.schema.json', value);
  const receipt = value as MachineReceipt;
  assertBinding(receipt, binding);
  if (requireStrict && !receipt.options.strict) throw new Error('PCR_STRICT_RECEIPT_REQUIRED');
  return receipt;
}
/** Production authoring requires both external checks; unchanged mappings may reuse strict evidence. */
export function verifyTaskMachineReceipt(value: unknown, binding: PcrBinding,
  action: 'create_new' | 'promote_legacy' | 'map_existing'): MachineReceipt {
  const receipt = verifyMachineReceipt(value, binding, true);
  if (action !== 'map_existing' && (!receipt.options.verify_uuids || !receipt.options.check_materials))
    throw new Error(`PCR_EXTERNAL_EVIDENCE_CHECKS_REQUIRED: ${action} requires --strict --verify-uuids --check-materials`);
  return receipt;
}
export function writeMachineReceipt(file: string, receipt: MachineReceipt): void {
  assertBuilderContract('pcr-machine-receipt.schema.json', receipt);
  // Evidence is immutable: choose a fresh path for changed inputs, never overwrite source or another receipt.
  writeFileSync(file, JSON.stringify(receipt, null, 2) + '\n', { flag: 'wx' });
}

export function verifyReceiptCommit(root: string, binding: PcrBinding, commit: string): void {
  if (!/^[a-f0-9]{40}$/u.test(commit)) throw new Error('PCR_RECEIPT_COMMIT_INVALID');
  const actual = execFileSync('git', ['-C', root, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  if (actual !== commit) throw new Error('PCR_RECEIPT_COMMIT_MISMATCH');
  for (const file of PCR_FILES) {
    const relative = binding.workspace === 'revision'
      ? `${binding.pcr_path}/revision/${file === 'manifest.yaml' ? 'manifest.next.yaml' : file}` : `${binding.pcr_path}/${file}`;
    const bytes = execFileSync('git', ['-C', root, 'show', `${commit}:${relative}`], { maxBuffer: 16 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] });
    if (createHash('sha256').update(bytes).digest('hex') !== binding.files[file]) throw new Error('PCR_RECEIPT_COMMIT_DIRTY');
  }
}
