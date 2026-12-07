import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateTerminationProtectionInput = {
  /** Whether to enable termination protection on the specified stack. */
  enableTerminationProtection: boolean;
  /** The name or unique ID of the stack for which you want to set termination protection. */
  stackName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateTerminationProtectionInputSchema: Schema<UpdateTerminationProtectionInput> =
  s.object<UpdateTerminationProtectionInput>(
    {
      enableTerminationProtection: s.boolean(),
      stackName: s.string(),
      _keysMap: {
        enableTerminationProtection: "EnableTerminationProtection",
        stackName: "StackName",
      },
    },
    { additionalProperties: s.json() },
  );
