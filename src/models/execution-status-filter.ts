import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ExecutionStatusFilter = {
  Unavailable: "UNAVAILABLE",
  Available: "AVAILABLE",
  Obsolete: "OBSOLETE",
  ExecuteInProgress: "EXECUTE_IN_PROGRESS",
  ExecuteComplete: "EXECUTE_COMPLETE",
  ExecuteFailed: "EXECUTE_FAILED",
  RollbackInProgress: "ROLLBACK_IN_PROGRESS",
  RollbackComplete: "ROLLBACK_COMPLETE",
  RollbackFailed: "ROLLBACK_FAILED",
} as const;
export type ExecutionStatusFilter =
  | (typeof ExecutionStatusFilter)[keyof typeof ExecutionStatusFilter]
  | (string & {});

export const executionStatusFilterSchema: EnumSchema<ExecutionStatusFilter> =
  s.enumOf<ExecutionStatusFilter>(ExecutionStatusFilter);
