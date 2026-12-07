import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Reserved for use by the CloudFormation CLI. */
export const OperationStatusPending = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  Success: "SUCCESS",
  Failed: "FAILED",
} as const;
export type OperationStatusPending =
  | (typeof OperationStatusPending)[keyof typeof OperationStatusPending]
  | (string & {});

export const operationStatusPendingSchema: EnumSchema<OperationStatusPending> =
  s.enumOf<OperationStatusPending>(OperationStatusPending);
