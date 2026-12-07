import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionStatusFilterSchema, type ExecutionStatusFilter } from "./execution-status-filter.js";

export type ActionListStackRefactorsRequest = {
  /** @default "ListStackRefactors" */
  action?: "ListStackRefactors";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * Execution status to use as a filter. Specify one or more execution status codes to list only
   * stack refactors with the specified execution status codes.
   */
  executionStatusFilter?: ExecutionStatusFilter[];
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /**
   * The maximum number of results to be returned with a single call. If the number of available
   * results exceeds this maximum, the response includes a NextToken value that you can assign to
   * the NextToken request parameter to get the next set of results.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionListStackRefactorsRequestSchema: Schema<ActionListStackRefactorsRequest> =
  s.object<ActionListStackRefactorsRequest>(
    {
      action: s.defaulted(s.literal("ListStackRefactors"), "ListStackRefactors"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      executionStatusFilter: s.optional(s.array(s.lazy(() => executionStatusFilterSchema))),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        executionStatusFilter: "ExecutionStatusFilter",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
