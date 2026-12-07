import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PhysicalResourceIdContextKeyValuePair = {
  /** The resource context key. */
  key: string;
  /** The resource context value. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const physicalResourceIdContextKeyValuePairSchema: Schema<PhysicalResourceIdContextKeyValuePair> =
  s.object<PhysicalResourceIdContextKeyValuePair>(
    {
      key: s.string(),
      value: s.string(),
      _keysMap: {
        key: "Key",
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
