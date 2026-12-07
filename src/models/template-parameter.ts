import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TemplateParameter = {
  /** The name associated with the parameter. */
  parameterKey?: string;
  /** The default value associated with the parameter. */
  defaultValue?: string;
  /** Flag indicating whether the parameter should be displayed as plain text in logs and UIs. */
  noEcho?: boolean;
  /** User defined description associated with the parameter. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const templateParameterSchema: Schema<TemplateParameter> = s.object<TemplateParameter>(
  {
    parameterKey: s.optional(s.string()),
    defaultValue: s.optional(s.string()),
    noEcho: s.optional(s.boolean()),
    description: s.optional(s.string()),
    _keysMap: {
      parameterKey: "ParameterKey",
      defaultValue: "DefaultValue",
      noEcho: "NoEcho",
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
