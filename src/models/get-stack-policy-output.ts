import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetStackPolicyOutput = {
  /**
   * Structure that contains the stack policy body. For more information, see Prevent updates to
   * stack resources in the CloudFormation User Guide.
   */
  stackPolicyBody?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStackPolicyOutputSchema: Schema<GetStackPolicyOutput> = s.object<GetStackPolicyOutput>(
  {
    stackPolicyBody: s.optional(s.string()),
    _keysMap: {
      stackPolicyBody: "StackPolicyBody",
    },
  },
  { additionalProperties: s.json() },
);
