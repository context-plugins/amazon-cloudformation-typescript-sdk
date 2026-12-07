import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RollbackStackOutput = {
  /** Unique identifier of the stack. */
  stackId?: string;
  /**
   * A unique identifier for this rollback operation that can be used to track the operation's
   * progress and events.
   */
  operationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rollbackStackOutputSchema: Schema<RollbackStackOutput> = s.object<RollbackStackOutput>(
  {
    stackId: s.optional(s.string()),
    operationId: s.optional(s.string()),
    _keysMap: {
      stackId: "StackId",
      operationId: "OperationId",
    },
  },
  { additionalProperties: s.json() },
);
