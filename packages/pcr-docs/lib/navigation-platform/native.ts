/** Native Makers and Node24-only Brotli bridge; never imported by Next Edge compilation. */
import {NAVIGATION_PACK_LIMIT} from '../navigation-trees.ts';
const integer=(value:unknown):value is number=>typeof value==='number'&&Number.isSafeInteger(value)&&value>=0;
function valid(condition:unknown):asserts condition{
 if(!condition)throw new Error('Invalid compressed prefetch transport.');
}
export async function decodePrefetchBrotli(compressed: Uint8Array, expectedBytes: number): Promise<Uint8Array> {
 valid(integer(expectedBytes) && expectedBytes > 0 && expectedBytes <= NAVIGATION_PACK_LIMIT
  && compressed.length > 0 && compressed.length <= NAVIGATION_PACK_LIMIT);
 const transform = new DecompressionStream('brotli' as ConstructorParameters<typeof DecompressionStream>[0]);
 const reader = transform.readable.getReader(), writer = transform.writable.getWriter();
 const output = new Uint8Array(expectedBytes); let offset = 0;
 const writing = (async () => {await writer.write(new Uint8Array(compressed).buffer); await writer.close();})();
 const reading = (async () => {
  for (;;) {
   const {done, value} = await reader.read(); if (done) break;
   let chunk: Uint8Array;
   if (value instanceof ArrayBuffer) chunk = new Uint8Array(value);
   else {valid(ArrayBuffer.isView(value)); chunk = new Uint8Array(value.buffer, value.byteOffset, value.byteLength);}
   valid(chunk.byteLength <= expectedBytes - offset); output.set(chunk, offset); offset += chunk.byteLength;
  }
  valid(offset === expectedBytes); return output;
 })();
 try {const [, result] = await Promise.all([writing, reading]); return result;}
 finally {await Promise.allSettled([reader.cancel(), writer.abort()]);}
}
