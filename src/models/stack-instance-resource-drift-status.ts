import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StackInstanceResourceDriftStatus = {
  InSync: "IN_SYNC",
  Modified: "MODIFIED",
  Deleted: "DELETED",
  NotChecked: "NOT_CHECKED",
  Unknown: "UNKNOWN",
  Unsupported: "UNSUPPORTED",
} as const;
export type StackInstanceResourceDriftStatus =
  | (typeof StackInstanceResourceDriftStatus)[keyof typeof StackInstanceResourceDriftStatus]
  | (string & {});

export const stackInstanceResourceDriftStatusSchema: EnumSchema<StackInstanceResourceDriftStatus> =
  s.enumOf<StackInstanceResourceDriftStatus>(StackInstanceResourceDriftStatus);
