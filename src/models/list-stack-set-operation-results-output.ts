import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stackSetOperationResultSummarySchema,
  type StackSetOperationResultSummary,
} from "./stack-set-operation-result-summary.js";

export type ListStackSetOperationResultsOutput = {
  /**
   * A list of StackSetOperationResultSummary structures that contain information about the
   * specified operation results, for accounts and Amazon Web Services Regions that are included in
   * the operation.
   */
  summaries?: StackSetOperationResultSummary[];
  /**
   * If the request doesn't return all results, NextToken is set to a token. To retrieve the next
   * set of results, call ListOperationResults again and assign that token to the request object's
   * NextToken parameter. If there are no remaining results, NextToken is set to null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStackSetOperationResultsOutputSchema: Schema<ListStackSetOperationResultsOutput> =
  s.object<ListStackSetOperationResultsOutput>(
    {
      summaries: s.optional(s.array(s.lazy(() => stackSetOperationResultSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        summaries: "Summaries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
