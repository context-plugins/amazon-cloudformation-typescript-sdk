import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Reserved for use by the CloudFormation CLI. */
export const CurrentOperationStatus = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  Success: "SUCCESS",
  Failed: "FAILED",
} as const;
export type CurrentOperationStatus =
  | (typeof CurrentOperationStatus)[keyof typeof CurrentOperationStatus]
  | (string & {});

export const currentOperationStatusSchema: EnumSchema<CurrentOperationStatus> =
  s.enumOf<CurrentOperationStatus>(CurrentOperationStatus);
