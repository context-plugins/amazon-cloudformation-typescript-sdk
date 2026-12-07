import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TestTypeOutput = {
  /** The Amazon Resource Name (ARN) of the extension. */
  typeVersionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testTypeOutputSchema: Schema<TestTypeOutput> = s.object<TestTypeOutput>(
  {
    typeVersionArn: s.optional(s.string()),
    _keysMap: {
      typeVersionArn: "TypeVersionArn",
    },
  },
  { additionalProperties: s.json() },
);
