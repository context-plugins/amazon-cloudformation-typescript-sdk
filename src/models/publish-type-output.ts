import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PublishTypeOutput = {
  /** The Amazon Resource Name (ARN) assigned to the public extension upon publication. */
  publicTypeArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publishTypeOutputSchema: Schema<PublishTypeOutput> = s.object<PublishTypeOutput>(
  {
    publicTypeArn: s.optional(s.string()),
    _keysMap: {
      publicTypeArn: "PublicTypeArn",
    },
  },
  { additionalProperties: s.json() },
);
