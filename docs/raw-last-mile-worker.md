---
title: Single-host raw download Worker preparation and operation boundary
docType: runbook
scope: repo
status: draft
authoritative: true
owner: tiangong-lca-pcr
language: en
whenToUse:
  - when preparing the optional exact-path Cloudflare Worker for the canonical raw coverage URL
whenToUpdate:
  - when source-pin construction, route scope, native transport or rollback requirements change
checkPaths:
  - builder/scripts/product-last-mile*
  - packages/pcr-docs/lib/raw-last-mile*
lastReviewedAt: 2026-11-30
lastReviewedCommit: c9c935c70a95b9eccda48c3891adee9cbbf0c2c0
lastReviewedNote: "Source-only preparation; no production route, DNS or proxy authorization is implied. PCR #211 reviewed the optional exact-path Cloudflare Worker assembler: current/candidate release.json and canonical raw-row proofs, bounded transitional pins with candidate-only stable acceptance, same-host authoritative origin transport, real representations and signed64-bit range compatibility. Proxying the existing record is a separate approval affecting the hostname; no second public host, source data/package change, provider mutation, credential transfer or native acceptance waiver is authorized. PCR #209/#211 reviewed the explicit 2026-11-30 user-authorized direct-EdgeOne exception only for canonical CPC JSON negotiated br/gzip HEAD versus verified identity GET. Positive origin/path/actual-AE scoping, optional declared coded HEAD length, exact identity length and all other framing/headers/GET decoding/SHA/Range gates are retained. Structured release proof validation, source/offline/navigation/108 identity contracts and fresh exact-source CI remain required. No CF proxy, vendor wait or new Preview gates this accepted case; normal expected-head merge is authorized, publication/root verification remain separate."
related:
  - pcr-documentation-site-contract.md
  - offline-distribution.md
---

# Single-host raw download Worker

## Current delivery boundary

Cloudflare proxying was explicitly rejected. This retained runbook and source
describe unactivated preparation, not the current delivery path or a pending
approval. Current publication stays on direct EdgeOne. On 2026-11-30 the user
accepted only the exact canonical CPC JSON URL's negotiated br/gzip HEAD declaration
with a following byte-exact identity GET. Its bodyless/status/type/MD5/download
headers, exact identity HEAD size, GET decoding/SHA, Range and all other paths
remain checked; coded HEAD length is its own optional declaration. See the
authoritative [publication contract](offline-distribution.md) and its executable
wire gate. Do not activate this Worker, change DNS, or wait for vendor repair as
a consequence of that exception.

This optional last-mile layer retains only `pcr.tiangong.earth`. It does not create
another custom domain, copy originals into deployment, move data away from Makers
Blob, change the primary Makers CNAME target, or alter no-fetch v4 navigation.
A source module and deployable bundle are preparation evidence; they do not prove
Cloudflare routing, cold CPU budget or HTTP egress behavior.

## Produce the reviewed artifact

Run the pinned Node toolchain in the exact reviewed, committed source checkout:

```sh
node builder/scripts/product-last-mile.ts --input /absolute/pins-input.json --output /absolute/new-owned-output
```

The output must be outside the source checkout. It contains `worker.mjs`,
`pins.json` and `deployment-plan.json`, with exact source/bundle hashes. Node's
built-in TypeScript stripping closes the two small runtime modules without a new
package or runtime import. Generated JavaScript is not committed.

Input `pins` has one approved release, or the current and candidate releases for
an explicit cutover/rollback. Each entry provides `releaseFile`, independently
trusted `releaseSha256`, exact `sourceCommit`, verified `originalFile` and canonical
`lastModified`; a CAS release also provides `rawManifestFile`. The top-level
`expectedCname` is the **freshly observed existing record target**, not a desired
replacement. Do not obtain a release digest from the same unverified response it
is supposed to authenticate. Use the original immutable release/checksum or a
qualified same-source build proof. No version number or “latest” release is guessed.

The assembler uses the ordinary full product-manifest parser. It checks the exact
release bytes/hash and source identity, canonical `web.probes.rawDownload` path,
original SHA/length and actual MD5 ETag. When declared, the canonical raw manifest's
bytes/hash/identity and selected JSON row must agree. All pins are bounded by the
existing 25 MB limit. No original or derivative body enters the Worker bundle.

At most two approved pins are compiled. A complete same-host origin GET must match
an approved length and SHA. Any declared Content-Length must also equal actual
bytes. Exposed origin validators must match the selected pin; identical approved
bodies with differing dates need an exact approved Last-Modified match. Unknown
bodies or stale/unapproved metadata fail closed. Before moving the final candidate,
refresh its pin from the final qualified release.json and metadata; an earlier
same-body build is not a final-source timestamp substitute. Before stable acceptance
or promotion, rebuild with **only the final qualified candidate pin** and repeat production qualification. Two pins are staging-only:
an old cached representation must not remain accepted under the new stable source.
Keep the prior one-pin Worker version for explicit rollback.

## Authoritative routing and encoding facts

Cloudflare [Worker Routes](https://developers.cloudflare.com/workers/configuration/routing/routes/)
run in front of an existing DNS origin; same-zone route fetch cannot invoke the
same-zone route. The exact HTTPS route pattern ends with `*` solely because query
strings participate in matching. The Worker still checks the exact host/path;
nearby prefix lookalikes fall through unchanged. A Worker Custom Domain is a
different architecture and is not used here. The native origin fetch is captured
synchronously for each request. A private hop marker grants no access and stops
mistaken application re-dispatch. This is not a Makers fetch/Cloud routing assumption.

Both GET and HEAD perform a real complete identity GET of the same canonical URL.
Client credentials, conditions and ranges are not forwarded to that read. The
source hash is checked before 200/206/304. Complete/sliced real bytes are rendered
with original JSON MIME, attachment/noindex/nosniff, validators and freshness.
Logical HEAD carries actual full data internally; HTTP egress must suppress only
the wire body. Large signed64-bit end/suffix ranges clamp to representation bounds;
large starts remain unsatisfiable. No dummy body or synthetic compressed data exists.

Cloudflare documents [fixed-body Content-Length and manual encoding](https://developers.cloudflare.com/workers/runtime-apis/response/)
and [no-transform preserving Content-Length](https://developers.cloudflare.com/speed/optimization/content/compression/).
The Worker selects identity, sets no Content-Encoding and uses `encodeBody: manual`
plus no-transform. The Cloudflare wrapper snapshots the runtime's trusted
`request.cf.clientAcceptEncoding` before any await, because the ordinary incoming
header may be normalized; a client-supplied pseudoheader is not trusted. Ordinary
browser Brotli/Gzip advertisements still allow identity;
explicit identity refusal returns 406. Existing static 0.4.14 can select compressed
representations: this layer preserves true original content/validators and symmetric
HEAD/GET metadata, not the old compression algorithm choice.

## Separate proxy approval and provider compatibility

A Route requires the existing record to be proxied. [Cloudflare proxy documentation](https://developers.cloudflare.com/dns/proxy-status/)
supports CNAME records but notes that some third-party CDN targets may be warned or
blocked; proxied CNAMEs are flattened. [Flattening can hide third-party ownership records](https://developers.cloudflare.com/dns/cname-flattening/set-up-cname-flattening/).
Makers' [custom-domain instructions](https://pages.edgeone.ai/document/custom-domain)
require its assigned CNAME and a valid existing binding. These documents do not
establish a Makers-specific guarantee for proxying or certificate renewal.

Before asking for the separate proxy flip, the operator must read the actual
account/zone, unique record ID/type/name/content/proxy state, routing conflicts,
certificates and relevant zone policies. The concrete proposed change is only the
existing `pcr.tiangong.earth` record's proxy flag; its actual target remains unchanged.
**All hostname traffic crosses Cloudflare after this flip**, although Worker code
executes only on the coverage route. This wider TLS/CDN effect requires explicit
approval; this runbook grants none.

[Full (strict) TLS](https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/full-strict/)
requires a valid unexpired origin certificate for the requested hostname. Preserve
`pcr.tiangong.earth` Host/SNI, existing Makers binding and the assigned CNAME target;
do not disable certificate verification or use a protected deployment host as a
substitute. Any new TLS override, unsupported CDN target, invalid binding or renewal
failure is a blocker requiring owner resolution. Do not silently broaden zone policy.

Create/upload the exact Worker without attaching a new public hostname. Keep both
[workers.dev](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/)
and [preview/version URLs](https://developers.cloudflare.com/workers/versions-and-deployments/version-urls/)
disabled and read back the effective settings before activation; disabling only
workers.dev is insufficient. The bundle rejects other hostnames even during staging.
The generated plan is an approval artifact, not a Wrangler/Cloudflare configuration
file and not an executed mutation. Use the supported operator interface for the
actual reviewed transaction; do not infer permissions from a logged-in session.

## Production acceptance and rollback

Retain the original native 0.4.14 baseline, provider negative results and exact
before-state. After separately authorized activation, test actual current/candidate
body SHA, cold GET, bodyless HEAD, all normal Accept-Encoding variants, exact length,
same-TLS-socket HEAD→GET, query, four-byte/large/suffix ranges, validators and
401/corrupt-origin negatives. Verify surrounding routes, assets, TLS/Makers binding
and v4 navigation, since proxying changes the whole hostname's network path. Local
loopback TLS proof alone does not authorize stable publication.

Use two pins only for the preparing cutover. Candidate-only requalification is
required before stable promotion; preserve the old one-pin deployment for rollback.
On failure,
restore the prior exact route and Worker version or remove only the newly attached
route. Restore only the approved proxy flag to the recorded before-state, preserving
the original CNAME target; restore the qualified primary stable product pointer if
needed. Recheck DNS, certificates, site/assets and the original same-socket baseline.
Do not delete CAS objects, repoint the primary CNAME or change unrelated DNS/routes.
Rollback itself needs its exact executed-state receipt. The original blanket
Makers JSON HEAD equality hold is superseded only by the narrowly documented
user-authorized direct-EdgeOne exception above; no other failed contract becomes
an accepted fallback.
