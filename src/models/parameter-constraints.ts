import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ParameterConstraints = {
  /** A list of values that are permitted for a parameter. */
  allowedValues?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parameterConstraintsSchema: Schema<ParameterConstraints> = s.object<ParameterConstraints>(
  {
    allowedValues: s.optional(s.array(s.string())),
    _keysMap: {
      allowedValues: "AllowedValues",
    },
  },
  { additionalProperties: s.json() },
);
