import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeStacksInput = {
  /**
   * If you don't pass a parameter to StackName, the API returns a response that describes all
   * resources in the account, which can impact performance. This requires ListStacks and
   * DescribeStacks permissions. Consider using the ListStacks API if you're not passing a parameter
   * to StackName. The IAM policy below can be added to IAM policies when you want to limit
   * resource-level permissions and avoid returning a response when no parameter is sent in the
   * request: { "Version": "2012-10-17", "Statement": [{ "Effect": "Deny", "Action":
   * "cloudformation:DescribeStacks", "NotResource": "arn:aws:cloudformation
   */
  stackName?: string;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeStacksInputSchema: Schema<DescribeStacksInput> = s.object<DescribeStacksInput>(
  {
    stackName: s.optional(s.string()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      stackName: "StackName",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
