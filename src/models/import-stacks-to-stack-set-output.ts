import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImportStacksToStackSetOutput = {
  /** The unique identifier for the StackSet operation. */
  operationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importStacksToStackSetOutputSchema: Schema<ImportStacksToStackSetOutput> =
  s.object<ImportStacksToStackSetOutput>(
    {
      operationId: s.optional(s.string()),
      _keysMap: {
        operationId: "OperationId",
      },
    },
    { additionalProperties: s.json() },
  );
