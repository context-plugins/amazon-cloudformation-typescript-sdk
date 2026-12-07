import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StackResourceDriftStatusFilter = {
  InSync: "IN_SYNC",
  Modified: "MODIFIED",
  Deleted: "DELETED",
  NotChecked: "NOT_CHECKED",
  Unknown: "UNKNOWN",
  Unsupported: "UNSUPPORTED",
} as const;
export type StackResourceDriftStatusFilter =
  | (typeof StackResourceDriftStatusFilter)[keyof typeof StackResourceDriftStatusFilter]
  | (string & {});

export const stackResourceDriftStatusFilterSchema: EnumSchema<StackResourceDriftStatusFilter> =
  s.enumOf<StackResourceDriftStatusFilter>(StackResourceDriftStatusFilter);
