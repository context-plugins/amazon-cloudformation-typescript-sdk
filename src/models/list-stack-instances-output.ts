import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stackInstanceSummarySchema, type StackInstanceSummary } from "./stack-instance-summary.js";

export type ListStackInstancesOutput = {
  /**
   * A list of StackInstanceSummary structures that contain information about the specified stack
   * instances.
   */
  summaries?: StackInstanceSummary[];
  /**
   * If the request doesn't return all the remaining results, NextToken is set to a token. To
   * retrieve the next set of results, call ListStackInstances again and assign that token to the
   * request object's NextToken parameter. If the request returns all results, NextToken is set to
   * null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStackInstancesOutputSchema: Schema<ListStackInstancesOutput> =
  s.object<ListStackInstancesOutput>(
    {
      summaries: s.optional(s.array(s.lazy(() => stackInstanceSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        summaries: "Summaries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
