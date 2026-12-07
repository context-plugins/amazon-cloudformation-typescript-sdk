import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The overall status of the operation. FAILED: The operation exceeded the specified failure
 * tolerance. The failure tolerance value that you've set for an operation is applied for each
 * Region during stack create and update operations. If the number of failed stacks within a Region
 * exceeds the failure tolerance, the status of the operation in the Region is set to FAILED. This
 * in turn sets the status of the operation as a whole to FAILED, and CloudFormation cancels the
 * operation in any remaining Regions. QUEUED: [Service-managed permissions] For automatic
 * deployments that require a sequence of oper
 */
export const StatusStackSetOperationSummary = {
  Running: "RUNNING",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
  Stopping: "STOPPING",
  Stopped: "STOPPED",
  Queued: "QUEUED",
} as const;
export type StatusStackSetOperationSummary =
  | (typeof StatusStackSetOperationSummary)[keyof typeof StatusStackSetOperationSummary]
  | (string & {});

export const statusStackSetOperationSummarySchema: EnumSchema<StatusStackSetOperationSummary> =
  s.enumOf<StatusStackSetOperationSummary>(StatusStackSetOperationSummary);
