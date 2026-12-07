import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The stack refactor execution operation status that's provided after calling the
 * ExecuteStackRefactor action.
 */
export const ExecutionStatusAwsCloudFormationStackRefactorApi = {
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
export type ExecutionStatusAwsCloudFormationStackRefactorApi =
  | (typeof ExecutionStatusAwsCloudFormationStackRefactorApi)[keyof typeof ExecutionStatusAwsCloudFormationStackRefactorApi]
  | (string & {});

export const executionStatusAwsCloudFormationStackRefactorApiSchema: EnumSchema<ExecutionStatusAwsCloudFormationStackRefactorApi> =
  s.enumOf<ExecutionStatusAwsCloudFormationStackRefactorApi>(
    ExecutionStatusAwsCloudFormationStackRefactorApi,
  );
