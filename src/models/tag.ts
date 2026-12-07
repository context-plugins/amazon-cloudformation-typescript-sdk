import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Tag = {
  /**
   * A string used to identify this tag. You can specify a maximum of 128 characters for a tag key.
   * Tags owned by Amazon Web Services have the reserved prefix: aws:.
   */
  key: string;
  /**
   * A string that contains the value for this tag. You can specify a maximum of 256 characters for
   * a tag value.
   */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagSchema: Schema<Tag> = s.object<Tag>(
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
