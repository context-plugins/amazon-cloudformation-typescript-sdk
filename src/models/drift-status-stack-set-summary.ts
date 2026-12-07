import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Status of the StackSet's actual configuration compared to its expected template and parameter
 * configuration. DRIFTED: One or more of the stack instances belonging to the StackSet differs from
 * the expected template and parameter configuration. A stack instance is considered to have drifted
 * if one or more of the resources in the associated stack have drifted. NOT_CHECKED: CloudFormation
 * hasn't checked the StackSet for drift. IN_SYNC: All the stack instances belonging to the StackSet
 * match the expected template and parameter configuration. UNKNOWN: This value is reserved for
 * future use.
 */
export const DriftStatusStackSetSummary = {
  Drifted: "DRIFTED",
  InSync: "IN_SYNC",
  Unknown: "UNKNOWN",
  NotChecked: "NOT_CHECKED",
} as const;
export type DriftStatusStackSetSummary =
  | (typeof DriftStatusStackSetSummary)[keyof typeof DriftStatusStackSetSummary]
  | (string & {});

export const driftStatusStackSetSummarySchema: EnumSchema<DriftStatusStackSetSummary> =
  s.enumOf<DriftStatusStackSetSummary>(DriftStatusStackSetSummary);
