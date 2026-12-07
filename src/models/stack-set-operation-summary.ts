import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionStackSetOperationSummarySchema,
  type ActionStackSetOperationSummary,
} from "./action-stack-set-operation-summary.js";
import {
  stackSetOperationPreferencesSchema,
  type StackSetOperationPreferences,
} from "./stack-set-operation-preferences.js";
import {
  stackSetOperationStatusDetailsSchema,
  type StackSetOperationStatusDetails,
} from "./stack-set-operation-status-details.js";
import {
  statusStackSetOperationSummarySchema,
  type StatusStackSetOperationSummary,
} from "./status-stack-set-operation-summary.js";

export type StackSetOperationSummary = {
  /** The unique ID of the StackSet operation. */
  operationId?: string;
  /**
   * The type of operation: CREATE, UPDATE, or DELETE. Create and delete operations affect only the
   * specified stack instances that are associated with the specified StackSet. Update operations
   * affect both the StackSet itself and all associated StackSet instances.
   */
  action?: ActionStackSetOperationSummary;
  /**
   * The overall status of the operation. FAILED: The operation exceeded the specified failure
   * tolerance. The failure tolerance value that you've set for an operation is applied for each
   * Region during stack create and update operations. If the number of failed stacks within a
   * Region exceeds the failure tolerance, the status of the operation in the Region is set to
   * FAILED. This in turn sets the status of the operation as a whole to FAILED, and CloudFormation
   * cancels the operation in any remaining Regions. QUEUED: [Service-managed permissions] For
   * automatic deployments that require a sequence of oper
   */
  status?: StatusStackSetOperationSummary;
  /**
   * The time at which the operation was initiated. Note that the creation times for the StackSet
   * operation might differ from the creation time of the individual stacks themselves. This is
   * because CloudFormation needs to perform preparatory work for the operation, such as dispatching
   * the work to the requested Regions, before actually creating the first stacks.
   */
  creationTimestamp?: Date;
  /**
   * The time at which the StackSet operation ended, across all accounts and Regions specified. Note
   * that this doesn't necessarily mean that the StackSet operation was successful, or even
   * attempted, in each account or Region.
   */
  endTimestamp?: Date;
  /** The status of the operation in details. */
  statusReason?: string;
  statusDetails?: StackSetOperationStatusDetails;
  operationPreferences?: StackSetOperationPreferences;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stackSetOperationSummarySchema: Schema<StackSetOperationSummary> =
  s.object<StackSetOperationSummary>(
    {
      operationId: s.optional(s.string()),
      action: s.optional(s.lazy(() => actionStackSetOperationSummarySchema)),
      status: s.optional(s.lazy(() => statusStackSetOperationSummarySchema)),
      creationTimestamp: s.optional(s.dateTime()),
      endTimestamp: s.optional(s.dateTime()),
      statusReason: s.optional(s.string()),
      statusDetails: s.optional(s.lazy(() => stackSetOperationStatusDetailsSchema)),
      operationPreferences: s.optional(s.lazy(() => stackSetOperationPreferencesSchema)),
      _keysMap: {
        operationId: "OperationId",
        action: "Action",
        status: "Status",
        creationTimestamp: "CreationTimestamp",
        endTimestamp: "EndTimestamp",
        statusReason: "StatusReason",
        statusDetails: "StatusDetails",
        operationPreferences: "OperationPreferences",
      },
    },
    { additionalProperties: s.json() },
  );
