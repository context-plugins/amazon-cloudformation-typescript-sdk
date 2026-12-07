import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListStackRefactorActionsInput = {
  /** The ID associated with the stack refactor created from the CreateStackRefactor action. */
  stackRefactorId: string;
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

export const listStackRefactorActionsInputSchema: Schema<ListStackRefactorActionsInput> =
  s.object<ListStackRefactorActionsInput>(
    {
      stackRefactorId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        stackRefactorId: "StackRefactorId",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
