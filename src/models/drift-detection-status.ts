import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the StackSet drift detection operation. COMPLETED: The drift detection operation
 * completed without failing on any stack instances. FAILED: The drift detection operation exceeded
 * the specified failure tolerance. PARTIAL_SUCCESS: The drift detection operation completed without
 * exceeding the failure tolerance for the operation. IN_PROGRESS: The drift detection operation is
 * currently being performed. STOPPED: The user has canceled the drift detection operation.
 */
export const DriftDetectionStatus = {
  Completed: "COMPLETED",
  Failed: "FAILED",
  PartialSuccess: "PARTIAL_SUCCESS",
  InProgress: "IN_PROGRESS",
  Stopped: "STOPPED",
} as const;
export type DriftDetectionStatus =
  | (typeof DriftDetectionStatus)[keyof typeof DriftDetectionStatus]
  | (string & {});

export const driftDetectionStatusSchema: EnumSchema<DriftDetectionStatus> =
  s.enumOf<DriftDetectionStatus>(DriftDetectionStatus);
