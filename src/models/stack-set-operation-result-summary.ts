import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountGateResultSchema, type AccountGateResult } from "./account-gate-result.js";
import {
  statusStackSetOperationResultSummarySchema,
  type StatusStackSetOperationResultSummary,
} from "./status-stack-set-operation-result-summary.js";

export type StackSetOperationResultSummary = {
  /**
   * [Self-managed permissions] The name of the Amazon Web Services account for this operation
   * result.
   */
  account?: string;
  /** The name of the Amazon Web Services Region for this operation result. */
  region?: string;
  /**
   * The result status of the StackSet operation for the given account in the given Region.
   * CANCELLED: The operation in the specified account and Region has been canceled. This is either
   * because a user has stopped the StackSet operation, or because the failure tolerance of the
   * StackSet operation has been exceeded. FAILED: The operation in the specified account and Region
   * failed. If the StackSet operation fails in enough accounts within a Region, the failure
   * tolerance for the StackSet operation as a whole might be exceeded. RUNNING: The operation in
   * the specified account and Region is currently in p
   */
  status?: StatusStackSetOperationResultSummary;
  /** The reason for the assigned result status. */
  statusReason?: string;
  accountGateResult?: AccountGateResult;
  /**
   * [Service-managed permissions] The organization root ID or organizational unit (OU) IDs that you
   * specified for DeploymentTargets.
   */
  organizationalUnitId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stackSetOperationResultSummarySchema: Schema<StackSetOperationResultSummary> =
  s.object<StackSetOperationResultSummary>(
    {
      account: s.optional(s.string()),
      region: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusStackSetOperationResultSummarySchema)),
      statusReason: s.optional(s.string()),
      accountGateResult: s.optional(s.lazy(() => accountGateResultSchema)),
      organizationalUnitId: s.optional(s.string()),
      _keysMap: {
        account: "Account",
        region: "Region",
        status: "Status",
        statusReason: "StatusReason",
        accountGateResult: "AccountGateResult",
        organizationalUnitId: "OrganizationalUnitId",
      },
    },
    { additionalProperties: s.json() },
  );
