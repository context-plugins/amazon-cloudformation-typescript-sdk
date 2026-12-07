import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteStackInstancesOutput = {
  /** The unique identifier for this StackSet operation. */
  operationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteStackInstancesOutputSchema: Schema<DeleteStackInstancesOutput> =
  s.object<DeleteStackInstancesOutput>(
    {
      operationId: s.optional(s.string()),
      _keysMap: {
        operationId: "OperationId",
      },
    },
    { additionalProperties: s.json() },
  );
