/** Zone-level Edge Function only. This is NOT a Makers middleware/Cloud Function transport. */
import {createRawLastMileKernel} from './raw-last-mile.ts';

export function createEdgeOneZoneLastMile(value: unknown) {
  const kernel = createRawLastMileKernel(value);
  return async (request: Request, invocationNativeOriginFetch: typeof fetch): Promise<Response | undefined> => {
    // The caller captures the zone runtime's authoritative native fetch synchronously at request entry.
    // Documented same-host fetch performs EdgeOne cache/origin pull, rather than application re-dispatch.
    const result = await kernel(request, {kind: 'edgeone-zone-origin', get: invocationNativeOriginFetch});
    return result === undefined ? undefined : new Response(result.body===null?null:new Uint8Array(result.body), {status: result.status, headers: result.headers});
  };
}
