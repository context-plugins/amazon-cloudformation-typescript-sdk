import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelUpdateStackInput = {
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

export const cancelUpdateStackInputSchema: Schema<CancelUpdateStackInput> = s.object<CancelUpdateStackInput>(
  {
    stackName: s.string(),
    clientRequestToken: s.optional(s.string()),
    _keysMap: {
      stackName: "StackName",
      clientRequestToken: "ClientRequestToken",
    },
  },
  { additionalProperties: s.json() },
);
