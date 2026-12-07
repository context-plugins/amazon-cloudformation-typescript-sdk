import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operationTypeSchema, type OperationType } from "./operation-type.js";

export type OperationEntry = {
  /** The type of operation. */
  operationType?: OperationType;
  /** The unique identifier for the operation. */
  operationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const operationEntrySchema: Schema<OperationEntry> = s.object<OperationEntry>(
  {
    operationType: s.optional(s.lazy(() => operationTypeSchema)),
    operationId: s.optional(s.string()),
    _keysMap: {
      operationType: "OperationType",
      operationId: "OperationId",
    },
  },
  { additionalProperties: s.json() },
);
