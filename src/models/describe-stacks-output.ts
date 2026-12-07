import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stackSchema, type Stack } from "./stack.js";

export type DescribeStacksOutput = {
  /** A list of stack structures. */
  stacks?: Stack[];
  /**
   * If the output exceeds 1 MB in size, a string that identifies the next page of stacks. If no
   * additional page exists, this value is null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeStacksOutputSchema: Schema<DescribeStacksOutput> = s.object<DescribeStacksOutput>(
  {
    stacks: s.optional(s.array(s.lazy(() => stackSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      stacks: "Stacks",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
