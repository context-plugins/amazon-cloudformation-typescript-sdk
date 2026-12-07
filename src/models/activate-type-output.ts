import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActivateTypeOutput = {
  /** The Amazon Resource Name (ARN) of the activated extension in this account and Region. */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const activateTypeOutputSchema: Schema<ActivateTypeOutput> = s.object<ActivateTypeOutput>(
  {
    arn: s.optional(s.string()),
    _keysMap: {
      arn: "Arn",
    },
  },
  { additionalProperties: s.json() },
);
