import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the change set, such as CREATE_PENDING, CREATE_COMPLETE, or FAILED. */
export const StatusDescribeChangeSetOutput = {
  CreatePending: "CREATE_PENDING",
  CreateInProgress: "CREATE_IN_PROGRESS",
  CreateComplete: "CREATE_COMPLETE",
  DeletePending: "DELETE_PENDING",
  DeleteInProgress: "DELETE_IN_PROGRESS",
  DeleteComplete: "DELETE_COMPLETE",
  DeleteFailed: "DELETE_FAILED",
  Failed: "FAILED",
} as const;
export type StatusDescribeChangeSetOutput =
  | (typeof StatusDescribeChangeSetOutput)[keyof typeof StatusDescribeChangeSetOutput]
  | (string & {});

export const statusDescribeChangeSetOutputSchema: EnumSchema<StatusDescribeChangeSetOutput> =
  s.enumOf<StatusDescribeChangeSetOutput>(StatusDescribeChangeSetOutput);
