import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the stack drift detection operation. DETECTION_COMPLETE: The stack drift detection
 * operation has successfully completed for all resources in the stack that support drift detection.
 * (Resources that don't currently support stack detection remain unchecked.) If you specified
 * logical resource IDs for CloudFormation to use as a filter for the stack drift detection
 * operation, only the resources with those logical IDs are checked for drift. DETECTION_FAILED: The
 * stack drift detection operation has failed for at least one resource in the stack. Results will
 * be available for resources on
 */
export const DetectionStatus = {
  DetectionInProgress: "DETECTION_IN_PROGRESS",
  DetectionFailed: "DETECTION_FAILED",
  DetectionComplete: "DETECTION_COMPLETE",
} as const;
export type DetectionStatus = (typeof DetectionStatus)[keyof typeof DetectionStatus] | (string & {});

export const detectionStatusSchema: EnumSchema<DetectionStatus> = s.enumOf<DetectionStatus>(DetectionStatus);
