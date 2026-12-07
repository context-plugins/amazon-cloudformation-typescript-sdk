import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetStackPolicyInput = {
  /** The name or unique stack ID that's associated with the stack whose policy you want to get. */
  stackName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getStackPolicyInputSchema: Schema<GetStackPolicyInput> = s.object<GetStackPolicyInput>(
  {
    stackName: s.string(),
    _keysMap: {
      stackName: "StackName",
    },
  },
  { additionalProperties: s.json() },
);
