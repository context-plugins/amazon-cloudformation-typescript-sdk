import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stackSetSummarySchema, type StackSetSummary } from "./stack-set-summary.js";

export type ListStackSetsOutput = {
  /** A list of StackSetSummary structures that contain information about the user's StackSets. */
  summaries?: StackSetSummary[];
  /**
   * If the request doesn't return all of the remaining results, NextToken is set to a token. To
   * retrieve the next set of results, call ListStackInstances again and assign that token to the
   * request object's NextToken parameter. If the request returns all results, NextToken is set to
   * null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStackSetsOutputSchema: Schema<ListStackSetsOutput> = s.object<ListStackSetsOutput>(
  {
    summaries: s.optional(s.array(s.lazy(() => stackSetSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      summaries: "Summaries",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
