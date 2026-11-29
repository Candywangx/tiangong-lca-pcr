import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type {InspectorSources} from '../lib/inspector-sources.ts';
import {decodeInspectorSources} from '../lib/source-inspector-data.ts';

/** Descriptors come from inspectorSources, which binds names and URLs to the record directory. */
export function readOriginalInspector(rawRoot: string, key: string, sources: InspectorSources) {
  const root = fs.realpathSync(rawRoot);
  const read = (source: InspectorSources['manifest']): Buffer => {
    const filename = path.join(root, source.url.slice('/generated/raw/'.length));
    const stat = fs.lstatSync(filename);
    if (!filename.startsWith(root + path.sep) || fs.realpathSync(filename) !== filename || !stat.isFile() || stat.size !== source.bytes)
      throw new Error('Invalid inspector source file: ' + source.url);
    const content = fs.readFileSync(filename);
    const digest = 'sha256:' + createHash('sha256').update(content).digest('hex');
    if (content.length !== source.bytes || digest !== source.sha256)
      throw new Error('Inspector source differs from the exported download: ' + source.url);
    return content;
  };
  return decodeInspectorSources(key, read(sources.manifest), read(sources.structured));
}
