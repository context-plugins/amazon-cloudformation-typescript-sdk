import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stackResourceSummarySchema, type StackResourceSummary } from "./stack-resource-summary.js";

export type ListStackResourcesOutput = {
  /** A list of StackResourceSummary structures. */
  stackResourceSummaries?: StackResourceSummary[];
  /**
   * If the output exceeds 1 MB, a string that identifies the next page of stack resources. If no
   * additional page exists, this value is null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStackResourcesOutputSchema: Schema<ListStackResourcesOutput> =
  s.object<ListStackResourcesOutput>(
    {
      stackResourceSummaries: s.optional(s.array(s.lazy(() => stackResourceSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        stackResourceSummaries: "StackResourceSummaries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
