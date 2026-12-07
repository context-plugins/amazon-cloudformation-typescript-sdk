import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionUpdateTerminationProtectionRequest = {
  /** @default "UpdateTerminationProtection" */
  action?: "UpdateTerminationProtection";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** Whether to enable termination protection on the specified stack. */
  enableTerminationProtection: boolean;
  /** The name or unique ID of the stack for which you want to set termination protection. */
  stackName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUpdateTerminationProtectionRequestSchema: Schema<ActionUpdateTerminationProtectionRequest> =
  s.object<ActionUpdateTerminationProtectionRequest>(
    {
      action: s.defaulted(s.literal("UpdateTerminationProtection"), "UpdateTerminationProtection"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      enableTerminationProtection: s.boolean(),
      stackName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        enableTerminationProtection: "EnableTerminationProtection",
        stackName: "StackName",
      },
    },
    { additionalProperties: s.json() },
  );
