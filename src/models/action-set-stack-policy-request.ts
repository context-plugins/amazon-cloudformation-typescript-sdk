import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionSetStackPolicyRequest = {
  /** @default "SetStackPolicy" */
  action?: "SetStackPolicy";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The name or unique stack ID that you want to associate a policy with. */
  stackName: string;
  /**
   * Structure that contains the stack policy body. For more information, see Prevent updates to
   * stack resources in the CloudFormation User Guide. You can specify either the StackPolicyBody or
   * the StackPolicyURL parameter, but not both.
   */
  stackPolicyBody?: string;
  /**
   * Location of a file that contains the stack policy. The URL must point to a policy (maximum
   * size: 16 KB) located in an Amazon S3 bucket in the same Amazon Web Services Region as the
   * stack. The location for an Amazon S3 bucket must start with https://. URLs from S3 static
   * websites are not supported. You can specify either the StackPolicyBody or the StackPolicyURL
   * parameter, but not both.
   */
  stackPolicyUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSetStackPolicyRequestSchema: Schema<ActionSetStackPolicyRequest> =
  s.object<ActionSetStackPolicyRequest>(
    {
      action: s.defaulted(s.literal("SetStackPolicy"), "SetStackPolicy"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackName: s.string(),
      stackPolicyBody: s.optional(s.string()),
      stackPolicyUrl: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackName: "StackName",
        stackPolicyBody: "StackPolicyBody",
        stackPolicyUrl: "StackPolicyURL",
      },
    },
    { additionalProperties: s.json() },
  );
