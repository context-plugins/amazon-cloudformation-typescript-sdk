import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSummarySchema, type TypeSummary } from "./type-summary.js";

export type ListTypesOutput = {
  /** A list of TypeSummary structures that contain information about the specified extensions. */
  typeSummaries?: TypeSummary[];
  /**
   * If the request doesn't return all the remaining results, NextToken is set to a token. To
   * retrieve the next set of results, call this action again and assign that token to the request
   * object's NextToken parameter. If the request returns all results, NextToken is set to null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTypesOutputSchema: Schema<ListTypesOutput> = s.object<ListTypesOutput>(
  {
    typeSummaries: s.optional(s.array(s.lazy(() => typeSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      typeSummaries: "TypeSummaries",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
