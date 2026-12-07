import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies how the concurrency level behaves during the operation execution.
 * STRICT_FAILURE_TOLERANCE: This option dynamically lowers the concurrency level to ensure the
 * number of failed accounts never exceeds the value of FailureToleranceCount +1. The initial actual
 * concurrency is set to the lower of either the value of the MaxConcurrentCount, or the value of
 * FailureToleranceCount +1. The actual concurrency is then reduced proportionally by the number of
 * failures. This is the default behavior. If failure tolerance or Maximum concurrent accounts are
 * set to percentages, the behavior is similar.
 */
export const ConcurrencyMode = {
  StrictFailureTolerance: "STRICT_FAILURE_TOLERANCE",
  SoftFailureTolerance: "SOFT_FAILURE_TOLERANCE",
} as const;
export type ConcurrencyMode = (typeof ConcurrencyMode)[keyof typeof ConcurrencyMode] | (string & {});

export const concurrencyModeSchema: EnumSchema<ConcurrencyMode> = s.enumOf<ConcurrencyMode>(ConcurrencyMode);
