import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The stack refactor operation status that's provided after calling the CreateStackRefactor action.
 */
export const StatusAwsCloudFormationStackRefactorApi = {
  CreateInProgress: "CREATE_IN_PROGRESS",
  CreateComplete: "CREATE_COMPLETE",
  CreateFailed: "CREATE_FAILED",
  DeleteInProgress: "DELETE_IN_PROGRESS",
  DeleteComplete: "DELETE_COMPLETE",
  DeleteFailed: "DELETE_FAILED",
} as const;
export type StatusAwsCloudFormationStackRefactorApi =
  | (typeof StatusAwsCloudFormationStackRefactorApi)[keyof typeof StatusAwsCloudFormationStackRefactorApi]
  | (string & {});

export const statusAwsCloudFormationStackRefactorApiSchema: EnumSchema<StatusAwsCloudFormationStackRefactorApi> =
  s.enumOf<StatusAwsCloudFormationStackRefactorApi>(StatusAwsCloudFormationStackRefactorApi);
