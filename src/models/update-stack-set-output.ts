import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateStackSetOutput = {
  /** The unique ID for this StackSet operation. */
  operationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateStackSetOutputSchema: Schema<UpdateStackSetOutput> = s.object<UpdateStackSetOutput>(
  {
    operationId: s.optional(s.string()),
    _keysMap: {
      operationId: "OperationId",
    },
  },
  { additionalProperties: s.json() },
);
