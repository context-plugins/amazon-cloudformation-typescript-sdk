import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stackSetOperationSummarySchema,
  type StackSetOperationSummary,
} from "./stack-set-operation-summary.js";

export type ListStackSetOperationsOutput = {
  /**
   * A list of StackSetOperationSummary structures that contain summary information about operations
   * for the specified StackSet.
   */
  summaries?: StackSetOperationSummary[];
  /**
   * If the request doesn't return all results, NextToken is set to a token. To retrieve the next
   * set of results, call ListOperationResults again and assign that token to the request object's
   * NextToken parameter. If there are no remaining results, NextToken is set to null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStackSetOperationsOutputSchema: Schema<ListStackSetOperationsOutput> =
  s.object<ListStackSetOperationsOutput>(
    {
      summaries: s.optional(s.array(s.lazy(() => stackSetOperationSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        summaries: "Summaries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
