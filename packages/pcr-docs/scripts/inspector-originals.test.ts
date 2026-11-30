import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createServer} from 'node:http';
import test from 'node:test';
import type {Download} from '../lib/types.ts';
import {inspectorSources} from '../lib/inspector-sources.ts';
import {loadInspectorSources} from '../lib/source-inspector-data.ts';

const directory = 'library/pcrs/material/sample';
const manifest = 'id: sample\nversion: "001"\n';
const structured = 'measurements:\n  - unit: kg\n    value: 0\nempty: {}\n';

function download(name: string, body: string, owner = directory): Download {
  return {name, url: '/generated/raw/' + owner + '/' + name, bytes: Buffer.byteLength(body),
    sha256: 'sha256:' + createHash('sha256').update(body).digest('hex')};
}

test('inspector sources bind both files to one exact current or historical record', () => {
  const files = [download('manifest.yaml', manifest), download('structured.yaml', structured)];
  const record = {sourcePath: directory, downloads: files};
  assert.deepEqual(inspectorSources(record), {manifest: files[0], structured: files[1]});
  assert.equal(inspectorSources({...record, downloads: files.slice(0, 1)}), undefined);
  assert.equal(inspectorSources({...record, downloads: [...files, files[0]!]}), undefined);
  assert.equal(inspectorSources({...record, sourcePath: directory + '/another'}), undefined);
  assert.equal(inspectorSources({...record, downloads: [download('manifest.snapshot.yaml', manifest), files[1]!]}), undefined);
  const version = directory + '/releases/1.0.0';
  const snapshot = [download('manifest.snapshot.yaml', manifest, version), download('structured.yaml', structured, version)];
  assert.deepEqual(inspectorSources({sourcePath: version, downloads: snapshot}), {manifest: snapshot[0], structured: snapshot[1]});
});

test('on-demand reads verify both native source responses before returning typed fields', async () => {
  const sources = {manifest: download('manifest.yaml', manifest), structured: download('structured.yaml', structured)};
  let responseText = structured;
  const server = createServer((request, response) => {
    response.setHeader('content-type', 'application/yaml');
    response.end(request.url === sources.manifest.url ? manifest : responseText);
  });
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve));
  try {
    const address = server.address();
    assert(address && typeof address !== 'string');
    const origin = 'http://127.0.0.1:' + address.port;
    const data = await loadInspectorSources('current/sample', sources, origin);
    assert.equal(JSON.stringify(data), '{"manifest":{"id":"sample","version":"001"},"structured":{"measurements":[{"unit":"kg","value":0}],"empty":{}}}');
    responseText = structured.replace('kg','mg');
    await assert.rejects(loadInspectorSources('current/sample', sources, origin), /digest mismatch/);
    responseText = structured.slice(0,-1);
    await assert.rejects(loadInspectorSources('current/sample', sources, origin), /Truncated/);
    responseText = structured + '\n';
    await assert.rejects(loadInspectorSources('current/sample', sources, origin), /exceeds declared/);
  } finally {
    server.closeAllConnections();
    await new Promise<void>(resolve => server.close(() => resolve()));
  }
});
