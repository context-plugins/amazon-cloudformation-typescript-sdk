import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Provides the status of the change set Hook. */
export const StatusDescribeChangeSetHooksOutput = {
  Planning: "PLANNING",
  Planned: "PLANNED",
  Unavailable: "UNAVAILABLE",
} as const;
export type StatusDescribeChangeSetHooksOutput =
  | (typeof StatusDescribeChangeSetHooksOutput)[keyof typeof StatusDescribeChangeSetHooksOutput]
  | (string & {});

export const statusDescribeChangeSetHooksOutputSchema: EnumSchema<StatusDescribeChangeSetHooksOutput> =
  s.enumOf<StatusDescribeChangeSetHooksOutput>(StatusDescribeChangeSetHooksOutput);
