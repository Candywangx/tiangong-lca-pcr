/** Worker ROUTE in front of the existing Makers DNS origin, never a Worker Custom Domain. */
import {createRawLastMileKernel, RAW_LAST_MILE_HOP_HEADER} from './raw-last-mile.ts';

export function createCloudflareRouteLastMile(value: unknown) {
  const kernel = createRawLastMileKernel(value);
  return async (request: Request, invocationNativeRouteFetch: typeof fetch): Promise<Response | undefined> => {
    // Cloudflare Route same-zone fetch goes to the DNS-defined origin and cannot invoke this same-zone route.
    // A generic application dispatcher, Workers Custom Domain self-fetch or Makers hook is not a valid substitute.
    const originalEncoding=(request as Request & {cf?:{clientAcceptEncoding?:unknown}}).cf?.clientAcceptEncoding;
    let logicalRequest=request;
    if(typeof originalEncoding==='string'&&['GET','HEAD'].includes(request.method)){
      const headers=new Headers();
      for(const name of [RAW_LAST_MILE_HOP_HEADER,'if-none-match','if-modified-since','range','if-range']){const value=request.headers.get(name);if(value!==null)headers.set(name,value);}
      headers.set('accept-encoding',originalEncoding);
      logicalRequest=new Request(request.url,{method:request.method,headers});
    }
    const result = await kernel(logicalRequest, {kind: 'cloudflare-route-origin', get: invocationNativeRouteFetch});
    if (result === undefined) return;
    const init: ResponseInit & {encodeBody: 'manual'} = {status: result.status, headers: result.headers, encodeBody: 'manual'};
    return new Response(result.body===null?null:new Uint8Array(result.body), init); // Fixed real bytes retain runtime-derived length; no-transform forbids recompression.
  };
}
