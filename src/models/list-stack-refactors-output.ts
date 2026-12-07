import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stackRefactorSummarySchema, type StackRefactorSummary } from "./stack-refactor-summary.js";

export type ListStackRefactorsOutput = {
  /**
   * Provides a summary of a stack refactor, including the following: StackRefactorId Status
   * StatusReason ExecutionStatus ExecutionStatusReason Description
   */
  stackRefactorSummaries: StackRefactorSummary[];
  /**
   * If the request doesn't return all the remaining results, NextToken is set to a token. To
   * retrieve the next set of results, call this action again and assign that token to the request
   * object's NextToken parameter. If the request returns all results, NextToken is set to null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStackRefactorsOutputSchema: Schema<ListStackRefactorsOutput> =
  s.object<ListStackRefactorsOutput>(
    {
      stackRefactorSummaries: s.array(s.lazy(() => stackRefactorSummarySchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        stackRefactorSummaries: "StackRefactorSummaries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
