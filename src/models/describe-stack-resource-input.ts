import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeStackResourceInput = {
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

export const describeStackResourceInputSchema: Schema<DescribeStackResourceInput> =
  s.object<DescribeStackResourceInput>(
    {
      stackName: s.string(),
      logicalResourceId: s.string(),
      _keysMap: {
        stackName: "StackName",
        logicalResourceId: "LogicalResourceId",
      },
    },
    { additionalProperties: s.json() },
  );
