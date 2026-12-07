import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsCloudFormationOperationsApiSchema,
  type StatusAwsCloudFormationOperationsApi,
} from "./status-aws-cloud-formation-operations-api.js";

export type AccountGateResult = {
  /**
   * The status of the account gate function. SUCCEEDED: The account gate function has determined
   * that the account and Region passes any requirements for a StackSet operation to occur.
   * CloudFormation proceeds with the stack operation in that account and Region. FAILED: The
   * account gate function has determined that the account and Region doesn't meet the requirements
   * for a StackSet operation to occur. CloudFormation cancels the StackSet operation in that
   * account and Region, and sets the StackSet operation result status for that account and Region
   * to FAILED. SKIPPED: CloudFormation has skipped callin
   */
  status?: StatusAwsCloudFormationOperationsApi;
  /**
   * The reason for the account gate status assigned to this account and Region for the StackSet
   * operation.
   */
  statusReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountGateResultSchema: Schema<AccountGateResult> = s.object<AccountGateResult>(
  {
    status: s.optional(s.lazy(() => statusAwsCloudFormationOperationsApiSchema)),
    statusReason: s.optional(s.string()),
    _keysMap: {
      status: "Status",
      statusReason: "StatusReason",
    },
  },
  { additionalProperties: s.json() },
);
