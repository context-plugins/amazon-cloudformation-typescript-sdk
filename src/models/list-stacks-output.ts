import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stackSummarySchema, type StackSummary } from "./stack-summary.js";

export type ListStacksOutput = {
  /** A list of StackSummary structures that contains information about the specified stacks. */
  stackSummaries?: StackSummary[];
  /**
   * If the output exceeds 1 MB in size, a string that identifies the next page of stacks. If no
   * additional page exists, this value is null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStacksOutputSchema: Schema<ListStacksOutput> = s.object<ListStacksOutput>(
  {
    stackSummaries: s.optional(s.array(s.lazy(() => stackSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      stackSummaries: "StackSummaries",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
