import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeChangeSetInput = {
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

export const describeChangeSetInputSchema: Schema<DescribeChangeSetInput> = s.object<DescribeChangeSetInput>(
  {
    changeSetName: s.string(),
    stackName: s.optional(s.string()),
    nextToken: s.optional(s.string()),
    includePropertyValues: s.optional(s.boolean()),
    _keysMap: {
      changeSetName: "ChangeSetName",
      stackName: "StackName",
      nextToken: "NextToken",
      includePropertyValues: "IncludePropertyValues",
    },
  },
  { additionalProperties: s.json() },
);
