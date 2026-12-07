import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateChangeSetOutput = {
  /** The Amazon Resource Name (ARN) of the change set. */
  id?: string;
  /** The unique ID of the stack. */
  stackId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createChangeSetOutputSchema: Schema<CreateChangeSetOutput> = s.object<CreateChangeSetOutput>(
  {
    id: s.optional(s.string()),
    stackId: s.optional(s.string()),
    _keysMap: {
      id: "Id",
      stackId: "StackId",
    },
  },
  { additionalProperties: s.json() },
);
