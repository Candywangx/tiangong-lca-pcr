/** Node-only encoding and bounded verification of the v10 physical transport. */
import {brotliCompressSync, brotliDecompressSync, constants, gzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {encodeSearchChannel, SearchChannelCapacityError} from '../lib/search-arithmetic.ts';
import {SEARCH_RAW_LIMIT,encodeSearchDisjointTails} from '../lib/search-pack.ts';
export function encodeBrotliSearchPack(payload:string, innerVersion:7|8|9, context = false, compact = false, disjoint = false):string {
  const bytes=Buffer.from(payload), inner=JSON.parse(payload) as {sourceCommit:string;language:string;firstLogicalShard:number};
  if(bytes.length>SEARCH_RAW_LIMIT)throw new Error('Search inner pack exceeds capacity.');
  if (disjoint && !compact) throw Error("Disjoint search requires the compact codec.");
  if (compact && !context) throw Error("Compact search requires the context codec.");
  let coded = bytes;
  let alternatives: (() => Iterable<Buffer>) | undefined;
  if (context) {
    const pack = JSON.parse(payload) as {dictionary: string[]; numericColumns: string[][]; shards:unknown[]};
    if (innerVersion !== 8 || pack.numericColumns.length !== 5) throw Error('Expected a canonical v8 search pack.');
    const count = pack.numericColumns.reduce((n, column) => column.reduce((m, text) => m + text.length + 1, n), 0);
    if (count > SEARCH_RAW_LIMIT) throw new SearchChannelCapacityError();
    const literal = pack.numericColumns[4]!;
    const supported = disjoint ? encodeSearchDisjointTails(pack, 'all-supported') : literal;
    const prior = supported.map((tail, row) => typeof tail !== 'string' && JSON.stringify(tail).length < JSON.stringify(literal[row]).length ? tail : literal[row]!);
    const numericColumns = pack.numericColumns.map((column, i) => i === 4 ? prior : encodeSearchChannel(column, i < 2 ? 2 : 1));
    const dictionary = compact && pack.dictionary.every(term => term && !term.includes(" "))
      ? pack.dictionary.join(" ") : pack.dictionary;
    coded = Buffer.from(JSON.stringify({...pack, dictionary, numericColumns}));
    if (disjoint) {
      // At most three whole-pack candidates, evaluated sequentially. Retain the
      // previous row heuristic, plus literal and all-supported representations.
      alternatives = function* () {
        yield Buffer.from(JSON.stringify({...pack, dictionary, numericColumns:[...numericColumns.slice(0,4),literal]}));
        yield Buffer.from(JSON.stringify({...pack, dictionary, numericColumns:[...numericColumns.slice(0,4),supported]}));
      };
    } else if (coded.length > SEARCH_RAW_LIMIT) throw new SearchChannelCapacityError();
  }
  const envelope={schemaVersion:disjoint?9:compact?8:context?7:6,encoding:disjoint?'v8-disjoint-brotli-base64':compact?'v8-compact-brotli-base64':context?'v8-context-brotli-base64':'v4-brotli-base64',sourceCommit:inner.sourceCommit,language:inner.language,firstLogicalShard:inner.firstLogicalShard,innerVersion,...(context?{codedBytes:coded.length}:{}),innerBytes:bytes.length,innerSha256:'sha256:'+createHash('sha256').update(bytes).digest('hex')};
  const encode = (value:Buffer) => {
    const compressed = brotliCompressSync(value, {params:{
      [constants.BROTLI_PARAM_QUALITY]:11, [constants.BROTLI_PARAM_LGWIN]:23,
    }});
    return JSON.stringify({...envelope,...(context ? {codedBytes:value.length} : {}),data:compressed.toString('base64')});
  };
  if (!alternatives) return encode(coded);
  let selected: string | undefined, selectedGzip = Infinity;
  const seen = new Set<string>();
  function consider(value:Buffer) {
    if (value.length > SEARCH_RAW_LIMIT) return;
    const digest = createHash('sha256').update(value).digest('hex');
    if (seen.has(digest)) return;
    seen.add(digest);
    const candidate = encode(value);
    if (Buffer.byteLength(candidate) > SEARCH_RAW_LIMIT) return;
    const size = gzipSync(candidate, {level:9}).length;
    if (size < selectedGzip) { selected = candidate; selectedGzip = size; }
  }
  consider(coded);
  for (const alternative of alternatives()) consider(alternative);
  if (selected === undefined) throw new SearchChannelCapacityError();
  return selected;
}
export function decodeBrotliSearchPack(bytes:Uint8Array, expected:number):Uint8Array {
  if(!Number.isSafeInteger(expected)||expected<1||expected>SEARCH_RAW_LIMIT)throw new Error('Invalid search decompression bound.');
  const decoded=brotliDecompressSync(bytes,{maxOutputLength:expected,info:true}) as unknown as {buffer:Buffer;engine:{bytesWritten:number}};
  if(decoded.buffer.length!==expected||decoded.engine.bytesWritten!==bytes.length)throw new Error('Invalid compressed search length.');
  return decoded.buffer;
}
