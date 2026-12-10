import test from 'node:test';
import assert from 'node:assert/strict';
import { FACTUAL_DIMENSIONS, requireFactualPass, verifyFactualReview, type FactualReview } from './factual-review.ts';
import { PCR_FILES, type FileHashes } from './pcr-check-receipt.ts';
const binding = { pcr_path: 'library/pcrs/test/group/product', workspace: 'current' as const,
  files: Object.fromEntries(PCR_FILES.map(f => [f, 'a'.repeat(64)])) as FileHashes };
function review(): FactualReview {
  return { ...binding, schema_version: 1, kind: 'pcr-factual-review', author_id: 'author', reviewer_id: 'reviewer', conclusion: 'pass',
    dimensions: FACTUAL_DIMENSIONS.map(id => ({ id, conclusion: 'pass', finding: 'Specific observed comparison',
      evidence: [{ pcr_pointer: 'pcr.en-US.md#boundary', source_ref: 'materials:original', locator: 'page 3', observation: 'Same product boundary' }] })) };
}
test('independent review requires all seven dimensions, exact bytes, distinct identities and original locators', () => {
  requireFactualPass(review(), binding, 'author');
  for (const mutate of [(r: FactualReview) => { r.reviewer_id = ' author '; },
    (r: FactualReview) => { r.dimensions[1]!.id = 'F01'; },
    (r: FactualReview) => { r.dimensions.pop(); },
    (r: FactualReview) => { r.dimensions[0]!.evidence = []; },
    (r: FactualReview) => { r.dimensions[0]!.evidence[0]!.locator = ' '; },
    (r: FactualReview) => { r.files = { ...r.files, 'pcr.zh-CN.md': 'b'.repeat(64) }; }]) {
    const r = review(); mutate(r); assert.throws(() => requireFactualPass(r, binding));
  }
  assert.throws(() => requireFactualPass(review(), binding, 'someone-else'), /INDEPENDENT/);
});
test('fail/manual_review are valid records but never factual passes', () => {
  for (const conclusion of ['fail', 'manual_review'] as const) {
    const r = review(); r.dimensions[0]!.conclusion = conclusion;
    assert.throws(() => verifyFactualReview(r, binding), /CONCLUSION_MISMATCH/);
    r.conclusion = conclusion; assert.equal(verifyFactualReview(r, binding).conclusion, conclusion);
    assert.throws(() => requireFactualPass(r, binding), /PCR_FACTUAL_REVIEW_/);
  }
});
