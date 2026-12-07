import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * CANCELLED: The operation in the specified account and Region has been canceled. This is either
 * because a user has stopped the StackSet operation, or because the failure tolerance of the
 * StackSet operation has been exceeded. FAILED: The operation in the specified account and Region
 * failed. If the StackSet operation fails in enough accounts within a Region, the failure tolerance
 * for the StackSet operation as a whole might be exceeded. FAILED_IMPORT: The import of the stack
 * instance in the specified account and Region failed and left the stack in an unstable state. Once
 * the issues causing the fai
 */
export const DetailedStatusAwsCloudFormationStackInstanceApi = {
  Pending: "PENDING",
  Running: "RUNNING",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  Cancelled: "CANCELLED",
  Inoperable: "INOPERABLE",
  SkippedSuspendedAccount: "SKIPPED_SUSPENDED_ACCOUNT",
  FailedImport: "FAILED_IMPORT",
} as const;
export type DetailedStatusAwsCloudFormationStackInstanceApi =
  | (typeof DetailedStatusAwsCloudFormationStackInstanceApi)[keyof typeof DetailedStatusAwsCloudFormationStackInstanceApi]
  | (string & {});

export const detailedStatusAwsCloudFormationStackInstanceApiSchema: EnumSchema<DetailedStatusAwsCloudFormationStackInstanceApi> =
  s.enumOf<DetailedStatusAwsCloudFormationStackInstanceApi>(DetailedStatusAwsCloudFormationStackInstanceApi);
