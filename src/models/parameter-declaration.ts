import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parameterConstraintsSchema, type ParameterConstraints } from "./parameter-constraints.js";

export type ParameterDeclaration = {
  /** The name that's associated with the parameter. */
  parameterKey?: string;
  /** The default value of the parameter. */
  defaultValue?: string;
  /** The type of parameter. */
  parameterType?: string;
  /**
   * Flag that indicates whether the parameter value is shown as plain text in logs and in the
   * Amazon Web Services Management Console.
   */
  noEcho?: boolean;
  /** The description that's associate with the parameter. */
  description?: string;
  parameterConstraints?: ParameterConstraints;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parameterDeclarationSchema: Schema<ParameterDeclaration> = s.object<ParameterDeclaration>(
  {
    parameterKey: s.optional(s.string()),
    defaultValue: s.optional(s.string()),
    parameterType: s.optional(s.string()),
    noEcho: s.optional(s.boolean()),
    description: s.optional(s.string()),
    parameterConstraints: s.optional(s.lazy(() => parameterConstraintsSchema)),
    _keysMap: {
      parameterKey: "ParameterKey",
      defaultValue: "DefaultValue",
      parameterType: "ParameterType",
      noEcho: "NoEcho",
      description: "Description",
      parameterConstraints: "ParameterConstraints",
    },
  },
  { additionalProperties: s.json() },
);
