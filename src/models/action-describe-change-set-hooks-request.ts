import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeChangeSetHooksRequest = {
  /** @default "DescribeChangeSetHooks" */
  action?: "DescribeChangeSetHooks";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The name or Amazon Resource Name (ARN) of the change set that you want to describe. */
  changeSetName: string;
  /**
   * If you specified the name of a change set, specify the stack name or stack ID (ARN) of the
   * change set you want to describe.
   */
  stackName?: string;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /** If specified, lists only the Hooks related to the specified LogicalResourceId. */
  logicalResourceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeChangeSetHooksRequestSchema: Schema<ActionDescribeChangeSetHooksRequest> =
  s.object<ActionDescribeChangeSetHooksRequest>(
    {
      action: s.defaulted(s.literal("DescribeChangeSetHooks"), "DescribeChangeSetHooks"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      changeSetName: s.string(),
      stackName: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      logicalResourceId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        changeSetName: "ChangeSetName",
        stackName: "StackName",
        nextToken: "NextToken",
        logicalResourceId: "LogicalResourceId",
      },
    },
    { additionalProperties: s.json() },
  );
