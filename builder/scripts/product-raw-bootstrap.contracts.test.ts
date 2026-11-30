import assert from 'node:assert/strict';
import {createHash, generateKeyPairSync} from 'node:crypto';
import test from 'node:test';
import {rawManifestBytes, type RawManifestRow} from '../../packages/pcr-docs/lib/raw-manifest.ts';
import type {ProductIdentity} from './product-identity.ts';
import {assertRecoveryOriginals, rawBootstrapPredecessor, signRawBootstrap, verifyRawBootstrap} from './product-raw-bootstrap.ts';

const prior: ProductIdentity = {
  schema: 1, version: '0.4.15', tag: 'v0.4.15', sourceCommit: 'd8f63b23ac4624e7f6bb0dc1c2c5bf0a09dec8d7',
  sourceFingerprint: 'sha256:' + 'f'.repeat(64),
};
const current = {...prior, version: '0.4.16', tag: 'v0.4.16', sourceCommit: 'a'.repeat(40)};
const productHash = 'b'.repeat(64);
const rows: RawManifestRow[] = ['a', 'b'].map(name => [
  '/generated/raw/library/' + name + '.json', 2, 'c'.repeat(64), 'application/json',
]);
function manifest(identity: ProductIdentity, files = rows) {
  return rawManifestBytes({schemaVersion: 1, identity, files});
}

test('only the two designated release transitions have a raw bootstrap predecessor', () => {
  assert.equal(rawBootstrapPredecessor(prior)?.sourceCommit, 'd2845bab63df2f590fc6cc46947138db71998b0e');
  assert.deepEqual(rawBootstrapPredecessor(current), {version: prior.version, tag: prior.tag, sourceCommit: prior.sourceCommit});
  assert.equal(rawBootstrapPredecessor({...current, version: '0.4.17', tag: 'v0.4.17'}), null);
  assert.equal(rawBootstrapPredecessor({...current, tag: prior.tag}), null);
});

test('repair requires identical paths, byte counts, hashes and media types on both source-bound ledgers', () => {
  const before = manifest(prior);
  const after = manifest(current);
  assertRecoveryOriginals(prior, before, current, after);
  for (const replacement of [
    manifest(current, rows.slice(0, 1)),
    manifest(current, [[rows[0]![0], 3, rows[0]![2], 'application/json'], rows[1]!]),
    manifest(current, [[rows[0]![0], 2, 'd'.repeat(64), 'application/json'], rows[1]!]),
    manifest(current, [rows[0]!, ['/generated/raw/library/c.json', 2, rows[1]![2], 'application/json']]),
    Buffer.from(Buffer.from(after).toString().replace('application/json', 'text/plain')),
    before,
  ]) assert.throws(() => assertRecoveryOriginals(prior, before, current, replacement));
  const changedPrior = {...prior, sourceCommit: 'e'.repeat(40)};
  assert.throws(() => assertRecoveryOriginals(changedPrior, manifest(changedPrior), current, after));
  const changedCurrent = {...current, sourceFingerprint: 'sha256:' + '0'.repeat(64)};
  assert.throws(() => assertRecoveryOriginals(prior, before, changedCurrent, manifest(changedCurrent)));
});

test('recovery signature binds its predecessor, new manifest, full object reuse and protected attempt', () => {
  const raw = manifest(current);
  const stage = {
    sourceCommit: current.sourceCommit, version: current.version, manifestSha256: 'sha256:' + createHash('sha256').update(raw).digest('hex'),
    paths: 2, uniqueObjects: 1, uploaded: 0, reused: 1, manifestUploaded: true,
  };
  const {privateKey, publicKey} = generateKeyPairSync('ed25519');
  const authority = current.sourceCommit + ':' + publicKey.export({type: 'spki', format: 'der'}).toString('base64url');
  const receipt = signRawBootstrap(current, raw, productHash, stage, privateKey, '12', '1');
  const {body} = JSON.parse(receipt.toString());
  assert.equal(body.schema, 2);
  assert.equal(body.kind, 'pcr-raw-production-stage-recovery');
  assert.equal(body.recoveryFrom.sourceCommit, prior.sourceCommit);
  assert.deepEqual([body.uploaded, body.reused, body.paths], [0, 1, 2]);
  assert.equal(verifyRawBootstrap(receipt, authority, current, raw, productHash, '12', '1').verified, true);
  assert.throws(() => signRawBootstrap(current, raw, productHash, {...stage, uploaded: 1, reused: 0}, privateKey, '12', '1'));
  assert.throws(() => verifyRawBootstrap(receipt, authority, current, raw, productHash, '12', '2'));
  const edited = Buffer.from(receipt.toString().replace(prior.sourceCommit, '0'.repeat(40)));
  assert.throws(() => verifyRawBootstrap(edited, authority, current, raw, productHash, '12', '1'));
});
