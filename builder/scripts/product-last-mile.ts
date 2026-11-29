/** Offline-only source/pin assembly. This module never calls Cloudflare or changes DNS/routes. */
import {createHash, randomUUID} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {lstatSync, mkdirSync, readFileSync, realpathSync, renameSync, rmSync, writeFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {validateProductManifest} from './product-release.ts';
import {RAW_MANIFEST_LIMIT, readRawManifestBytes} from '../../packages/pcr-docs/lib/raw-manifest.ts';
import {RAW_LAST_MILE_HOST, RAW_LAST_MILE_PATH, RAW_LAST_MILE_LIMIT, readRawLastMileBinding, readRawLastMileBindings, type RawLastMileBinding} from '../../packages/pcr-docs/lib/raw-last-mile.ts';
const hash = (bytes: Uint8Array, algorithm = 'sha256') => createHash(algorithm).update(bytes).digest('hex');
function requireThat(condition: unknown): asserts condition {if (!condition) throw Error('Unverified last-mile deployment input');}
export interface LastMileReleaseInput {
  releaseBytes: Uint8Array; releaseSha256: string; sourceCommit: string;
  original: Uint8Array; lastModified: string; rawManifestBytes?: Uint8Array;
}
/** Uses the ordinary complete release parser, then verifies the selected exact source/manifest row. */
export function lastMilePinFromRelease(input: LastMileReleaseInput): RawLastMileBinding {
  requireThat(input.releaseBytes.length > 0 && input.releaseBytes.length < 4_000_000
    && /^[a-f0-9]{64}$/u.test(input.releaseSha256) && hash(input.releaseBytes) === input.releaseSha256);
  const release = validateProductManifest(JSON.parse(new TextDecoder('utf-8', {fatal: true}).decode(input.releaseBytes)));
  requireThat(release.identity.sourceCommit === input.sourceCommit);
  const probe = release.web.probes.rawDownload;
  requireThat(probe.path === RAW_LAST_MILE_PATH && input.original.length === probe.bytes && 'sha256:' + hash(input.original) === probe.sha256);
  const rawProbe = release.web.probes.rawManifest;
  if (rawProbe) {
    requireThat(input.rawManifestBytes && input.rawManifestBytes.length === rawProbe.bytes && 'sha256:' + hash(input.rawManifestBytes) === rawProbe.sha256);
    const manifest = readRawManifestBytes(input.rawManifestBytes, release.identity), row = manifest.files.find(row => row[0] === RAW_LAST_MILE_PATH);
    requireThat(row && row[1] === probe.bytes && 'sha256:' + row[2] === probe.sha256 && row[3] === 'application/json');
  } else requireThat(input.rawManifestBytes === undefined);
  return readRawLastMileBinding({schemaVersion: 1, sourceCommit: release.identity.sourceCommit,
    bytes: probe.bytes, sha256: probe.sha256, etag: '"' + hash(input.original, 'md5') + '"', lastModified: input.lastModified,
    ...(rawProbe ? {manifestSha256: rawProbe.sha256} : {})});
}
export interface LastMilePinFile {
  releaseFile: string; releaseSha256: string; sourceCommit: string; originalFile: string;
  lastModified: string; rawManifestFile?: string;
}
export interface LastMileWorkerInput {pins: LastMilePinFile[]; expectedCname: string}
const runtimeFiles = ['packages/pcr-docs/lib/raw-last-mile.ts', 'packages/pcr-docs/lib/raw-last-mile-cloudflare.ts'] as const;
function regularBytes(file: string, limit: number): Buffer {
  const stat = lstatSync(file); requireThat(stat.isFile() && !stat.isSymbolicLink() && stat.size > 0 && stat.size < limit);
  const bytes = readFileSync(file); requireThat(bytes.length === stat.size); return bytes;
}
/** Produces a closed, dependency-free ES module; generated JS stays outside the source repository. */
export function buildLastMileWorker(root: string, input: LastMileWorkerInput, output: string) {
  root = realpathSync(root);
  requireThat(execFileSync('git',['status','--porcelain','--untracked-files=no'],{cwd:root,encoding:'utf8'}).trim()==='');
  requireThat(input && Array.isArray(input.pins) && input.pins.length >= 1 && input.pins.length <= 2
    && typeof input.expectedCname==='string'&&/^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/u.test(input.expectedCname));
  const pins = input.pins.map(spec => lastMilePinFromRelease({releaseBytes: regularBytes(spec.releaseFile, 4_000_000),
    releaseSha256: spec.releaseSha256, sourceCommit: spec.sourceCommit, original: regularBytes(spec.originalFile, RAW_LAST_MILE_LIMIT), lastModified: spec.lastModified,
    ...(spec.rawManifestFile === undefined ? {} : {rawManifestBytes: regularBytes(spec.rawManifestFile, RAW_MANIFEST_LIMIT)})}));
  const config = {schemaVersion: 1, bindings: readRawLastMileBindings({schemaVersion: 1, bindings: pins})};
  const sourceCommit = execFileSync('git', ['rev-parse', 'HEAD'], {cwd: root, encoding: 'utf8'}).trim();
  const sources = [...runtimeFiles,'builder/scripts/product-last-mile.ts'].map(file => {
    const bytes = regularBytes(path.join(root, file), 1_000_000);
    const committed = execFileSync('git', ['show', sourceCommit + ':' + file], {cwd: root, maxBuffer: 1_000_000});
    requireThat(bytes.equals(committed)); return {path: file, bytes: bytes.length, sha256: hash(bytes), source: bytes.toString('utf8')};
  });
  const kernel = stripTypeScriptTypes(sources[0]!.source, {mode: 'strip'});
  let wrapper = stripTypeScriptTypes(sources[1]!.source, {mode: 'strip'});
  const importLine = "import {createRawLastMileKernel, RAW_LAST_MILE_HOP_HEADER} from './raw-last-mile.ts';";
  requireThat(!/^\s*import\s/mu.test(kernel) && wrapper.split(importLine).length === 2);
  wrapper = wrapper.replace(importLine, ''); requireThat(!/^\s*import\s/mu.test(wrapper));
  const entry = `\nconst releasePins=${JSON.stringify(config)};\nconst handleLastMile=createCloudflareRouteLastMile(releasePins);\nexport default {async fetch(request){\n const nativeRouteFetch=fetch;\n const url=new URL(request.url);\n if(url.hostname!==RAW_LAST_MILE_HOST)return new Response(null,{status:404,headers:{'cache-control':'no-store'}});\n return (await handleLastMile(request,nativeRouteFetch))??nativeRouteFetch(request);\n}};\n`;
  const bundle = Buffer.from(kernel + '\n' + wrapper + entry); requireThat(bundle.length < 5_000_000);
  output = path.join(realpathSync(path.dirname(path.resolve(output))),path.basename(output));
  requireThat(output!==root&&!output.startsWith(root+path.sep));
  const stage = output + '.stage-' + randomUUID(); mkdirSync(stage, {recursive: false});
  try {
    writeFileSync(path.join(stage, 'worker.mjs'), bundle, {flag: 'wx'});
    writeFileSync(path.join(stage, 'pins.json'), JSON.stringify(config, null, 2) + '\n', {flag: 'wx'});
    const plan = {schemaVersion: 1, sourceCommit, worker: {name: 'pcr-json-last-mile', main: 'worker.mjs', compatibility_date: '2026-11-29', workers_dev: false, preview_urls: false,
      routes: [{pattern: 'https://' + RAW_LAST_MILE_HOST + RAW_LAST_MILE_PATH + '*', zone_name: 'tiangong.earth'}]},
      workerSha256: hash(bundle), workerBytes: bundle.length,
      stablePromotion:{eligible:pins.length===1,requiredPinCount:1,requiresExactQualifiedFinalSource:true,note:'Two pins are staging-only; rebuild candidate-only and requalify before stable. Retain old one-pin version for explicit rollback.'},
      sourceFiles: sources.map(({source: _source, ...file}) => file),
      releaseInputs: input.pins.map(({originalFile: _original, rawManifestFile: _raw, ...proof}) => proof),
      separateApprovalRequired: {operation: 'Enable proxy on the existing DNS CNAME record', name: RAW_LAST_MILE_HOST, type: 'CNAME', currentTargetMustEqual: input.expectedCname,
        proposed: {proxied: true}, preserve: ['record id', 'zone/account', 'name', 'type', 'content/target', 'TTL'], scope: 'All hostname traffic crosses Cloudflare; only Worker execution is path-scoped', authorized: false},
      preflight: ['Re-read exact account/zone/DNS record, Worker-name ownership and routing conflicts', 'Verify active edge certificate and Full(strict) origin TLS without Host/SNI override',
        'Check Cloudflare accepts this exact third-party CNAME and Makers domain/certificate remains active behind proxy', 'Confirm workers.dev and preview URLs disabled before route activation', 'Retain prior route/proxy settings and owner-approved rollback'],
      acceptance: ['Full actual cold GET and bodyless same-socket HEAD metadata on current and candidate pins', 'Identity and ordinary browser Accept-Encoding', '4-byte, suffix, huge64-bit bounds, If-Range, ETag/modified-since, auth/redirect/corrupt-source negatives', 'Current/historical en/zh reading, native v4 exact bytes/no-fetch and absence of resource failures', 'Stable channel remains held until exact production proof'],
      rollback: ['Remove/revert only the reviewed exact route', 'Restore exact prior existing-record proxy setting if it was changed', 'Keep the recorded qualified stable release if candidate strict acceptance fails', 'Never repoint CNAME target or expose a workers.dev hostname']};
    writeFileSync(path.join(stage, 'deployment-plan.json'), JSON.stringify(plan, null, 2) + '\n', {flag: 'wx'});
    renameSync(stage, output); return plan;
  } finally {rmSync(stage, {recursive: true, force: true});}
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [flag, inputFile, outputFlag, output, ...extra] = process.argv.slice(2);
  requireThat(flag === '--input' && inputFile && outputFlag === '--output' && output && extra.length === 0);
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
  const value = JSON.parse(regularBytes(inputFile, 1_000_000).toString('utf8')) as LastMileWorkerInput;
  process.stdout.write(JSON.stringify(buildLastMileWorker(root, value, output)) + '\n');
}
