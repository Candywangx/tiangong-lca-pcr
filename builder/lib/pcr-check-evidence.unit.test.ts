import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { cliFlowReader, verifyFlowIdentities, type FlowCommandRunner } from './pcr-check-evidence.ts';
import { parsePcrMarkdownToStructured } from './markdown-projection.ts';

const uuid = '12345678-1234-4234-8234-123456789abc';
const content = { flowDataSet: { flowInformation: { dataSetInformation: {
  'common:UUID': uuid, name: { baseName: [{ '@xml:lang': 'en', '#text': 'Milk' }, { '@xml:lang': 'zh', '#text': '牛奶' }] },
} } } };
const subject = (version = '01.00.000', stateCode = 100) => ({ type: 'flow', id: uuid, version, stateCode });
const dataset = (version = '01.00.000') => ({ schemaVersion: 1, operation: 'dataset flow get', status: 'completed',
  data: { subject: subject(version), content }, error: null });
const versions = (items = [subject()], nextCursor: string | null = null) => ({ schemaVersion: 1, operation: 'dataset flow versions', status: 'completed',
  data: { items }, completeness: { hasMore: nextCursor !== null, nextCursor, truncated: false }, error: null });
const legacy = { state_code: 100, flow: content };
const success = (value: unknown) => ({ status: 0, stdout: JSON.stringify(value), stderr: '' });
const failure = (code: string, status = 2) => ({ status, stdout: JSON.stringify({ schemaVersion: 1, status: 'failed',
  error: { category: code === 'SUPABASE_OAUTH_LOGIN_REQUIRED' ? 'authentication' : 'input', code, message: `Inspect CLI: ${code}` } }), stderr: '' });
function verify(read: (uuid: string) => unknown) {
  const projections = (['en-US', 'zh-CN'] as const).map(language => {
    const p = parsePcrMarkdownToStructured(readFileSync(new URL(`../fixtures/measurement-44125/pcr.${language}.md`, import.meta.url), 'utf8'));
    p.processInventory = []; assert.ok(p.referenceFlowDefinition);
    p.referenceFlowDefinition.product_flow = { uuid, name: language === 'en-US' ? 'Milk' : '牛奶' }; return p;
  });
  verifyFlowIdentities(projections[0]!, projections[1]!, read);
}

test('dataset CLI discovers all visible versions, pins the newest published one and verifies original bilingual content once', () => {
  const calls: string[][] = [];
  const pages = [versions([subject()], 'page-2'), versions([subject('03.00.000', 0), subject('02.00.000')]), dataset('02.00.000')];
  const run: FlowCommandRunner = (command, args) => { assert.equal(command, 'tiangong-lca'); calls.push([...args]); return success(pages.shift()); };
  verify(cliFlowReader('tiangong-lca', run));
  assert.deepEqual(calls, [
    ['dataset', 'flow', 'versions', '--id', uuid, '--limit', '100', '--json'],
    ['dataset', 'flow', 'versions', '--id', uuid, '--limit', '100', '--cursor', 'page-2', '--json'],
    ['dataset', 'flow', 'get', '--id', uuid, '--version', '02.00.000', '--json'],
  ]);
});
test('dataset identity check requires the actual published state, subject UUID, content UUID and official names', () => {
  verify(() => dataset());
  const good = dataset();
  for (const bad of [
    { ...good, data: { ...good.data, subject: { ...subject(), stateCode: 20 } }, state_code: 100 },
    { ...good, data: { ...good.data, subject: { ...subject(), stateCode: '100' } } },
    { ...good, data: { ...good.data, subject: { ...subject(), id: 'substituted' } } },
    { ...good, data: { ...good.data, subject: { ...subject(), type: 'process' } } },
    { ...good, data: { ...good.data, content: { flowDataSet: { flowInformation: { dataSetInformation: { 'common:UUID': 'substituted' } } } } } },
    { ...good, data: { subject: subject() }, flow: content },
    { ...good, status: 'unknown' }, { ...good, schemaVersion: 2 },
  ]) assert.throws(() => verify(() => bad), /IDENTITY_INVALID/);
  const renamed = structuredClone(good); renamed.data.content.flowDataSet.flowInformation.dataSetInformation.name.baseName[1]!['#text'] = '奶粉';
  assert.throws(() => verify(() => renamed), /NAME_MISMATCH/);
});
test('unsupported dataset commands fall back to legacy flow get and retain that entrypoint for subsequent reads', () => {
  for (const code of ['UNKNOWN_COMMAND', 'CAPABILITY_UNSUPPORTED']) {
    const calls: string[][] = [];
    const reader = cliFlowReader('legacy-cli', (_command, args) => {
      calls.push([...args]); return args[0] === 'dataset' ? failure(code) : success(legacy);
    });
    verify(reader); reader(uuid);
    assert.equal(calls.length, 3);
    assert.deepEqual(calls[1], ['flow', 'get', '--id', uuid, '--state-code', '100', '--json']);
    assert.deepEqual(calls[2], calls[1]);
  }
});
test('authentication, argument and service failures retain the CLI error code without trying another entrypoint', () => {
  for (const code of ['SUPABASE_OAUTH_LOGIN_REQUIRED', 'VALUE_REQUIRED', 'ARGUMENTS_INVALID', 'DATASET_READ_FAILED']) {
    let calls = 0;
    const reader = cliFlowReader('fixture', () => { calls++; return failure(code, 1); });
    assert.throws(() => reader(uuid), new RegExp(`PCR_UUID_CLI_ERROR \\[${code}\\]`)); assert.equal(calls, 1);
    assert.throws(() => verify(() => JSON.parse(failure(code).stdout) as unknown), new RegExp(code));
  }
});
test('both unsupported entrypoints report UNKNOWN_COMMAND, including legacy stderr JSON errors', () => {
  let calls = 0;
  const reader = cliFlowReader('fixture', () => { calls++; return { ...failure('UNKNOWN_COMMAND'), stdout: '', stderr: failure('UNKNOWN_COMMAND').stdout }; });
  assert.throws(() => reader(uuid), /CLI_ERROR \[UNKNOWN_COMMAND\]/); assert.equal(calls, 2);
});
test('script entrypoints use Node and dataset get errors are not swallowed after discovery', () => {
  let calls = 0;
  const reader = cliFlowReader('/fixture/cli.ts', (command, args) => {
    assert.equal(command, process.execPath); assert.equal(args[0], '/fixture/cli.ts'); calls++;
    return calls === 1 ? success(versions()) : failure('SUPABASE_OAUTH_LOGIN_REQUIRED', 1);
  });
  assert.throws(() => reader(uuid), /SUPABASE_OAUTH_LOGIN_REQUIRED/); assert.equal(calls, 2);
});
test('version discovery fails closed for unpublished, incomplete, cyclic or substituted results', () => {
  for (const [page, pattern] of [
    [versions([subject('01.00.000', 20)]), /PUBLISHED_VERSION_UNAVAILABLE/],
    [{ ...versions(), completeness: { truncated: true } }, /VERSIONS_INVALID/],
    [{ ...versions(), data: { items: [{ ...subject(), id: 'substituted' }] } }, /VERSIONS_INVALID/],
    [{ ...versions(), completeness: { hasMore: true, nextCursor: null, truncated: false } }, /VERSIONS_INCOMPLETE/],
    [versions([subject()], 'repeated'), /VERSIONS_INCOMPLETE/],
  ] as const) assert.throws(() => cliFlowReader('fixture', () => success(page))(uuid), pattern);
  let calls = 0;
  assert.throws(() => cliFlowReader('fixture', () => success(++calls === 1 ? versions() : dataset('02.00.000')))(uuid), /VERSION_MISMATCH/);
});
test('malformed JSON, failed processes and error envelopes on exit zero cannot become successful reads', () => {
  for (const [result, pattern] of [
    [{ status: 0, stdout: '{bad', stderr: '' }, /READ_INVALID/],
    [{ status: 1, stdout: '', stderr: 'transport failed' }, /READ_FAILED/],
    [{ ...success(null), error: new Error('ENOENT') }, /READ_FAILED.*ENOENT/],
    [{ ...failure('DATASET_READ_FAILED'), status: 0 }, /CLI_ERROR \[DATASET_READ_FAILED\]/],
  ] as const) assert.throws(() => cliFlowReader('fixture', () => result)(uuid), pattern);
});
