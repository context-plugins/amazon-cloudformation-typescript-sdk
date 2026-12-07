import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If the change set execution status is AVAILABLE, you can execute the change set. If you can't
 * execute the change set, the status indicates why. For example, a change set might be in an
 * UNAVAILABLE state because CloudFormation is still creating it or in an OBSOLETE state because the
 * stack was already updated.
 */
export const ExecutionStatus = {
  Unavailable: "UNAVAILABLE",
  Available: "AVAILABLE",
  ExecuteInProgress: "EXECUTE_IN_PROGRESS",
  ExecuteComplete: "EXECUTE_COMPLETE",
  ExecuteFailed: "EXECUTE_FAILED",
  Obsolete: "OBSOLETE",
} as const;
export type ExecutionStatus = (typeof ExecutionStatus)[keyof typeof ExecutionStatus] | (string & {});

export const executionStatusSchema: EnumSchema<ExecutionStatus> = s.enumOf<ExecutionStatus>(ExecutionStatus);
