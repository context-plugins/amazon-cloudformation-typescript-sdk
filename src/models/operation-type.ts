import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of operation. */
export const OperationType = {
  CreateStack: "CREATE_STACK",
  UpdateStack: "UPDATE_STACK",
  DeleteStack: "DELETE_STACK",
  ContinueRollback: "CONTINUE_ROLLBACK",
  Rollback: "ROLLBACK",
  CreateChangeset: "CREATE_CHANGESET",
} as const;
export type OperationType = (typeof OperationType)[keyof typeof OperationType] | (string & {});

export const operationTypeSchema: EnumSchema<OperationType> = s.enumOf<OperationType>(OperationType);
