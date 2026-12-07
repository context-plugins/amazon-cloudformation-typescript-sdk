import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the operation. */
export const OperationStatus = {
  InProgress: "IN_PROGRESS",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
} as const;
export type OperationStatus = (typeof OperationStatus)[keyof typeof OperationStatus] | (string & {});

export const operationStatusSchema: EnumSchema<OperationStatus> = s.enumOf<OperationStatus>(OperationStatus);
