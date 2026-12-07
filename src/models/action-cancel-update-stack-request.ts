import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionCancelUpdateStackRequest = {
  /** @default "CancelUpdateStack" */
  action?: "CancelUpdateStack";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * If you don't pass a parameter to StackName, the API returns a response that describes all
   * resources in the account. The IAM policy below can be added to IAM policies when you want to
   * limit resource-level permissions and avoid returning a response when no parameter is sent in
   * the request: { "Version": "2012-10-17", "Statement": [{ "Effect": "Deny", "Action":
   * "cloudformation:DescribeStacks", "NotResource": "arn:aws:cloudformation:*:*:stack/*&#47;*" }] }
   * The name or the unique stack ID that's associated with the stack.
   */
  stackName: string;
  /**
   * A unique identifier for this CancelUpdateStack request. Specify this token if you plan to retry
   * requests so that CloudFormation knows that you're not attempting to cancel an update on a stack
   * with the same name. You might retry CancelUpdateStack requests to ensure that CloudFormation
   * successfully received them.
   */
  clientRequestToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCancelUpdateStackRequestSchema: Schema<ActionCancelUpdateStackRequest> =
  s.object<ActionCancelUpdateStackRequest>(
    {
      action: s.defaulted(s.literal("CancelUpdateStack"), "CancelUpdateStack"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackName: s.string(),
      clientRequestToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackName: "StackName",
        clientRequestToken: "ClientRequestToken",
      },
    },
    { additionalProperties: s.json() },
  );
