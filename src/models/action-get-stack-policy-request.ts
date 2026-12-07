import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetStackPolicyRequest = {
  /** @default "GetStackPolicy" */
  action?: "GetStackPolicy";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The name or unique stack ID that's associated with the stack whose policy you want to get. */
  stackName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetStackPolicyRequestSchema: Schema<ActionGetStackPolicyRequest> =
  s.object<ActionGetStackPolicyRequest>(
    {
      action: s.defaulted(s.literal("GetStackPolicy"), "GetStackPolicy"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackName: "StackName",
      },
    },
    { additionalProperties: s.json() },
  );
