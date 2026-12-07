import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeStackEventsRequest = {
  /** @default "DescribeStackEvents" */
  action?: "DescribeStackEvents";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The name or the unique stack ID that's associated with the stack, which aren't always
   * interchangeable: Running stacks: You can specify either the stack's name or its unique stack
   * ID. Deleted stacks: You must specify the unique stack ID.
   */
  stackName: string;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeStackEventsRequestSchema: Schema<ActionDescribeStackEventsRequest> =
  s.object<ActionDescribeStackEventsRequest>(
    {
      action: s.defaulted(s.literal("DescribeStackEvents"), "DescribeStackEvents"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackName: s.string(),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackName: "StackName",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
