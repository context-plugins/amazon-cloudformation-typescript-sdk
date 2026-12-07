import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeStackResourceRequest = {
  /** @default "DescribeStackResource" */
  action?: "DescribeStackResource";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The name or the unique stack ID that's associated with the stack, which aren't always
   * interchangeable: Running stacks: You can specify either the stack's name or its unique stack
   * ID. Deleted stacks: You must specify the unique stack ID.
   */
  stackName: string;
  /** The logical name of the resource as specified in the template. */
  logicalResourceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeStackResourceRequestSchema: Schema<ActionDescribeStackResourceRequest> =
  s.object<ActionDescribeStackResourceRequest>(
    {
      action: s.defaulted(s.literal("DescribeStackResource"), "DescribeStackResource"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackName: s.string(),
      logicalResourceId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackName: "StackName",
        logicalResourceId: "LogicalResourceId",
      },
    },
    { additionalProperties: s.json() },
  );
