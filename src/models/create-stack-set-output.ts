import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateStackSetOutput = {
  /** The ID of the StackSet that you're creating. */
  stackSetId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createStackSetOutputSchema: Schema<CreateStackSetOutput> = s.object<CreateStackSetOutput>(
  {
    stackSetId: s.optional(s.string()),
    _keysMap: {
      stackSetId: "StackSetId",
    },
  },
  { additionalProperties: s.json() },
);
