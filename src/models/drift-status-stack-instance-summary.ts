import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Status of the stack instance's actual configuration compared to the expected template and
 * parameter configuration of the StackSet it belongs to. DRIFTED: The stack differs from the
 * expected template and parameter configuration of the StackSet it belongs to. A stack instance is
 * considered to have drifted if one or more of the resources in the associated stack have drifted.
 * NOT_CHECKED: CloudFormation hasn't checked if the stack instance differs from its expected
 * StackSet configuration. IN_SYNC: The stack instance's actual configuration matches its expected
 * StackSet configuration. UNKNOWN: This
 */
export const DriftStatusStackInstanceSummary = {
  Drifted: "DRIFTED",
  InSync: "IN_SYNC",
  Unknown: "UNKNOWN",
  NotChecked: "NOT_CHECKED",
} as const;
export type DriftStatusStackInstanceSummary =
  | (typeof DriftStatusStackInstanceSummary)[keyof typeof DriftStatusStackInstanceSummary]
  | (string & {});

export const driftStatusStackInstanceSummarySchema: EnumSchema<DriftStatusStackInstanceSummary> =
  s.enumOf<DriftStatusStackInstanceSummary>(DriftStatusStackInstanceSummary);
