import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The drift status of the stack when the change set was created. Valid values: DRIFTED – The stack
 * has drifted from its last deployment. IN_SYNC – The stack is in sync with its last deployment.
 * NOT_CHECKED – CloudFormation doesn’t currently return this value. UNKNOWN – The drift status
 * could not be determined. Only present for drift-aware change sets.
 */
export const StackDriftStatus = {
  Drifted: "DRIFTED",
  InSync: "IN_SYNC",
  Unknown: "UNKNOWN",
  NotChecked: "NOT_CHECKED",
} as const;
export type StackDriftStatus = (typeof StackDriftStatus)[keyof typeof StackDriftStatus] | (string & {});

export const stackDriftStatusSchema: EnumSchema<StackDriftStatus> =
  s.enumOf<StackDriftStatus>(StackDriftStatus);
