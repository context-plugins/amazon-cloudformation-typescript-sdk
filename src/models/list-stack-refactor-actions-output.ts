import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stackRefactorActionSchema, type StackRefactorAction } from "./stack-refactor-action.js";

export type ListStackRefactorActionsOutput = {
  /** The stack refactor actions. */
  stackRefactorActions: StackRefactorAction[];
  /**
   * If the request doesn't return all the remaining results, NextToken is set to a token. To
   * retrieve the next set of results, call this action again and assign that token to the request
   * object's NextToken parameter. If the request returns all results, NextToken is set to null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStackRefactorActionsOutputSchema: Schema<ListStackRefactorActionsOutput> =
  s.object<ListStackRefactorActionsOutput>(
    {
      stackRefactorActions: s.array(s.lazy(() => stackRefactorActionSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        stackRefactorActions: "StackRefactorActions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
