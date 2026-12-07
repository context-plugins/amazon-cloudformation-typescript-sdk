import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The drift status of the resource in a stack instance. DELETED: The resource differs from its
 * expected template configuration in that the resource has been deleted. MODIFIED: One or more
 * resource properties differ from their expected template values. IN_SYNC: The resource's actual
 * configuration matches its expected template configuration. NOT_CHECKED: CloudFormation doesn't
 * currently return this value.
 */
export const StackResourceDriftStatusStackInstanceResourceDriftsSummary = {
  InSync: "IN_SYNC",
  Modified: "MODIFIED",
  Deleted: "DELETED",
  NotChecked: "NOT_CHECKED",
  Unknown: "UNKNOWN",
  Unsupported: "UNSUPPORTED",
} as const;
export type StackResourceDriftStatusStackInstanceResourceDriftsSummary =
  | (typeof StackResourceDriftStatusStackInstanceResourceDriftsSummary)[keyof typeof StackResourceDriftStatusStackInstanceResourceDriftsSummary]
  | (string & {});

export const stackResourceDriftStatusStackInstanceResourceDriftsSummarySchema: EnumSchema<StackResourceDriftStatusStackInstanceResourceDriftsSummary> =
  s.enumOf<StackResourceDriftStatusStackInstanceResourceDriftsSummary>(
    StackResourceDriftStatusStackInstanceResourceDriftsSummary,
  );
