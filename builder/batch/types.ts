import type { MachineReceipt, PcrBinding } from '../lib/pcr-check-receipt.ts';
import type { FactualReview } from '../lib/factual-review.ts';
export type TaskState = 'queued' | 'authoring' | 'check_passed' | 'factual_passed' | 'manual_review' | 'integrated';
export interface WaveTask {
  task_id: string; pcr_path: string; pcr_id: string; cpc_codes: string[];
  action: 'create_new' | 'promote_legacy' | 'map_existing'; mapping_type: 'exact' | 'broader' | 'narrower' | 'proxy';
  rationale: string; reuse_search: string;
}
export interface BatchManifest {
  schema_version: 1; batch_id: string; classification_system: 'cpc'; classification_version: string;
  approved_by: string; approved_at_utc: string; decision: string; tasks: WaveTask[];
}
export interface BatchTask extends WaveTask {
  state: TaskState; reason: string; author_id?: string; slot?: string; base_commit?: string;
  author_commit?: string; machine?: MachineReceipt; factual?: FactualReview;
  integration_commit?: string; integration_checks?: string[]; integrated_binding?: PcrBinding;
}
export interface BatchLedger {
  schema_version: 1; root: string; manifest: BatchManifest; baseline: string; integration_worktree: string;
  slots: Record<string, string>; slot_heads?: Record<string, string>; tasks: BatchTask[];
  pending?: { task_ids: string[]; base: string; tree: string; checks: string[]; candidate?: IntegrationCandidate };
}
export interface IntegrationCandidate { commit: string; worktree: string }
