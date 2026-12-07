import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Parameter = {
  /**
   * The key associated with the parameter. If you don't specify a key and value for a particular
   * parameter, CloudFormation uses the default value that's specified in your template.
   */
  parameterKey?: string;
  /** The input value associated with the parameter. */
  parameterValue?: string;
  /**
   * During a stack update, use the existing parameter value that the stack is using for a given
   * parameter key. If you specify true, do not specify a parameter value.
   */
  usePreviousValue?: boolean;
  /**
   * Read-only. The value that corresponds to a Systems Manager parameter key. This field is
   * returned only for Systems Manager parameter types in the template. For more information, see
   * Specify existing resources at runtime with CloudFormation-supplied parameter types in the
   * CloudFormation User Guide.
   */
  resolvedValue?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const parameterSchema: Schema<Parameter> = s.object<Parameter>(
  {
    parameterKey: s.optional(s.string()),
    parameterValue: s.optional(s.string()),
    usePreviousValue: s.optional(s.boolean()),
    resolvedValue: s.optional(s.string()),
    _keysMap: {
      parameterKey: "ParameterKey",
      parameterValue: "ParameterValue",
      usePreviousValue: "UsePreviousValue",
      resolvedValue: "ResolvedValue",
    },
  },
  { additionalProperties: s.json() },
);
