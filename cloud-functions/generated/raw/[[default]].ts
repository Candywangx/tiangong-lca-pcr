/// <reference path="../../../packages/pcr-docs/lib/raw-binding.d.ts" />
import { rawLastModified } from '../../../packages/pcr-docs/lib/raw-head.ts';
import { getStore } from '@edgeone/pages-blob';
import { createRawDownloadHandler, RAW_STORE_NAME } from '../../../packages/pcr-docs/lib/raw-blob-route.ts';

// SDK 0.0.19 accepts runtime-injected credentials when the object contains only name/consistency.
declare module '@edgeone/pages-blob' {
  function getStore(options: {name: string; consistency: 'strong'}): import('@edgeone/pages-blob').Store;
}

let initialized: Promise<ReturnType<typeof createRawDownloadHandler>> | undefined;
export async function onRequest({request}: {request: Request}): Promise<Response> {
  try {
    initialized ??= Promise.all([import('../../../packages/pcr-docs/.generated/raw-binding.json', {with:{type:'json'}}),
      import('../../../packages/pcr-docs/.generated/raw-http.json', {with:{type:'json'}})])
      .then(([binding,index]) => createRawDownloadHandler(binding.default, getStore({name: RAW_STORE_NAME, consistency:'strong'}), rawLastModified(index.default,binding.default)))
      .catch(error => {initialized = undefined; throw error;});
    return await (await initialized)(request);
  } catch {
    return new Response(null, {status:503, headers:{'cache-control':'no-store','x-content-type-options':'nosniff'}});
  }
}
