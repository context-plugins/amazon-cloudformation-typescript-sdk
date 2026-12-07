import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Status of the resource's actual configuration compared to its expected configuration. DELETED:
 * The resource differs from its expected template configuration because the resource has been
 * deleted. MODIFIED: One or more resource properties differ from their expected values (as defined
 * in the stack template and any values specified as template parameters). IN_SYNC: The resource's
 * actual configuration matches its expected template configuration. NOT_CHECKED: CloudFormation
 * does not currently return this value. UNKNOWN: CloudFormation could not run drift detection for
 * the resource. See the DriftSta
 */
export const StackResourceDriftStatus = {
  InSync: "IN_SYNC",
  Modified: "MODIFIED",
  Deleted: "DELETED",
  NotChecked: "NOT_CHECKED",
  Unknown: "UNKNOWN",
  Unsupported: "UNSUPPORTED",
} as const;
export type StackResourceDriftStatus =
  | (typeof StackResourceDriftStatus)[keyof typeof StackResourceDriftStatus]
  | (string & {});

export const stackResourceDriftStatusSchema: EnumSchema<StackResourceDriftStatus> =
  s.enumOf<StackResourceDriftStatus>(StackResourceDriftStatus);
