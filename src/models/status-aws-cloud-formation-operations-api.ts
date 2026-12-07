import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the account gate function. SUCCEEDED: The account gate function has determined that
 * the account and Region passes any requirements for a StackSet operation to occur. CloudFormation
 * proceeds with the stack operation in that account and Region. FAILED: The account gate function
 * has determined that the account and Region doesn't meet the requirements for a StackSet operation
 * to occur. CloudFormation cancels the StackSet operation in that account and Region, and sets the
 * StackSet operation result status for that account and Region to FAILED. SKIPPED: CloudFormation
 * has skipped callin
 */
export const StatusAwsCloudFormationOperationsApi = {
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  Skipped: "SKIPPED",
} as const;
export type StatusAwsCloudFormationOperationsApi =
  | (typeof StatusAwsCloudFormationOperationsApi)[keyof typeof StatusAwsCloudFormationOperationsApi]
  | (string & {});

export const statusAwsCloudFormationOperationsApiSchema: EnumSchema<StatusAwsCloudFormationOperationsApi> =
  s.enumOf<StatusAwsCloudFormationOperationsApi>(StatusAwsCloudFormationOperationsApi);
