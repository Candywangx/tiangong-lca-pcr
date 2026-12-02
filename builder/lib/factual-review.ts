import { assertBuilderContract } from './schema-contracts.ts';
import { assertBinding, type PcrBinding } from './pcr-check-receipt.ts';
export const FACTUAL_DIMENSIONS = ['F01', 'F02', 'F03', 'F04', 'F05', 'F06', 'F07'] as const;
export type ReviewConclusion = 'pass' | 'fail' | 'manual_review';
export interface FactualReview extends PcrBinding {
  schema_version: 1; kind: 'pcr-factual-review'; author_id: string; reviewer_id: string;
  conclusion: ReviewConclusion;
  dimensions: { id: typeof FACTUAL_DIMENSIONS[number]; conclusion: ReviewConclusion; finding: string;
    evidence: { pcr_pointer: string; source_ref: string; locator: string; observation: string }[] }[];
}
/** Structural/identity verification only. This is not a machine determination of scientific truth. */
export function verifyFactualReview(value: unknown, binding: PcrBinding, authorId?: string): FactualReview {
  assertBuilderContract('pcr-factual-review.schema.json', value);
  const review = value as FactualReview;
  assertBinding(review, binding);
  if (review.author_id.trim() === review.reviewer_id.trim() || (authorId !== undefined && review.author_id !== authorId))
    throw new Error('PCR_FACTUAL_REVIEW_NOT_INDEPENDENT: author/reviewer identity mismatch');
  if (new Set(review.dimensions.map(dimension => dimension.id)).size !== FACTUAL_DIMENSIONS.length)
    throw new Error('PCR_FACTUAL_REVIEW_INCOMPLETE: exactly one entry for every dimension is required');
  const actual: ReviewConclusion = review.dimensions.some(d => d.conclusion === 'fail') ? 'fail'
    : review.dimensions.some(d => d.conclusion === 'manual_review') ? 'manual_review' : 'pass';
  if (review.conclusion !== actual) throw new Error('PCR_FACTUAL_REVIEW_CONCLUSION_MISMATCH');
  return review;
}
export function requireFactualPass(value: unknown, binding: PcrBinding, authorId?: string): FactualReview {
  const review = verifyFactualReview(value, binding, authorId);
  if (review.conclusion !== 'pass') throw new Error(`PCR_FACTUAL_REVIEW_${review.conclusion.toUpperCase()}`);
  return review;
}
