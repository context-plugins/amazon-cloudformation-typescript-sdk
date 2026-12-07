import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeChangeSetRequest = {
  /** @default "DescribeChangeSet" */
  action?: "DescribeChangeSet";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The name or Amazon Resource Name (ARN) of the change set that you want to describe. */
  changeSetName: string;
  /**
   * If you specified the name of a change set, specify the stack name or ID (ARN) of the change set
   * you want to describe.
   */
  stackName?: string;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /** If true, the returned changes include detailed changes in the property values. */
  includePropertyValues?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeChangeSetRequestSchema: Schema<ActionDescribeChangeSetRequest> =
  s.object<ActionDescribeChangeSetRequest>(
    {
      action: s.defaulted(s.literal("DescribeChangeSet"), "DescribeChangeSet"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      changeSetName: s.string(),
      stackName: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      includePropertyValues: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        changeSetName: "ChangeSetName",
        stackName: "StackName",
        nextToken: "NextToken",
        includePropertyValues: "IncludePropertyValues",
      },
    },
    { additionalProperties: s.json() },
  );
