import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Status of the resource's actual configuration compared to its expected configuration. DELETED:
 * The resource differs from its expected configuration in that it has been deleted. MODIFIED: The
 * resource differs from its expected configuration. NOT_CHECKED: CloudFormation hasn't checked if
 * the resource differs from its expected configuration. Any resources that don't currently support
 * drift detection have a status of NOT_CHECKED. For more information, see Resource type support for
 * imports and drift detection. If you performed a ContinueUpdateRollback operation on a stack,
 * resources skipped using R
 */
export const StackResourceDriftStatusStackResourceDriftInformationSummary = {
  InSync: "IN_SYNC",
  Modified: "MODIFIED",
  Deleted: "DELETED",
  NotChecked: "NOT_CHECKED",
  Unknown: "UNKNOWN",
  Unsupported: "UNSUPPORTED",
} as const;
export type StackResourceDriftStatusStackResourceDriftInformationSummary =
  | (typeof StackResourceDriftStatusStackResourceDriftInformationSummary)[keyof typeof StackResourceDriftStatusStackResourceDriftInformationSummary]
  | (string & {});

export const stackResourceDriftStatusStackResourceDriftInformationSummarySchema: EnumSchema<StackResourceDriftStatusStackResourceDriftInformationSummary> =
  s.enumOf<StackResourceDriftStatusStackResourceDriftInformationSummary>(
    StackResourceDriftStatusStackResourceDriftInformationSummary,
  );
