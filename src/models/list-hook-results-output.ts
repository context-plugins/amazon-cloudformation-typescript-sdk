import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hookResultSummarySchema, type HookResultSummary } from "./hook-result-summary.js";
import {
  targetTypeListHookResultsOutputSchema,
  type TargetTypeListHookResultsOutput,
} from "./target-type-list-hook-results-output.js";

export type ListHookResultsOutput = {
  /** The target type. */
  targetType?: TargetTypeListHookResultsOutput;
  /** The unique identifier of the Hook invocation target. */
  targetId?: string;
  /**
   * A list of HookResultSummary structures that provides the status and Hook status reason for each
   * Hook invocation for the specified target.
   */
  hookResults?: HookResultSummary[];
  /** Pagination token, null or empty if no more results. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listHookResultsOutputSchema: Schema<ListHookResultsOutput> = s.object<ListHookResultsOutput>(
  {
    targetType: s.optional(s.lazy(() => targetTypeListHookResultsOutputSchema)),
    targetId: s.optional(s.string()),
    hookResults: s.optional(s.array(s.lazy(() => hookResultSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      targetType: "TargetType",
      targetId: "TargetId",
      hookResults: "HookResults",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
