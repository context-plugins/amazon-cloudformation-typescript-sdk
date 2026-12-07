import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeVersionSummarySchema, type TypeVersionSummary } from "./type-version-summary.js";

export type ListTypeVersionsOutput = {
  /**
   * A list of TypeVersionSummary structures that contain information about the specified
   * extension's versions.
   */
  typeVersionSummaries?: TypeVersionSummary[];
  /**
   * If the request doesn't return all of the remaining results, NextToken is set to a token. To
   * retrieve the next set of results, call this action again and assign that token to the request
   * object's NextToken parameter. If the request returns all results, NextToken is set to null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTypeVersionsOutputSchema: Schema<ListTypeVersionsOutput> = s.object<ListTypeVersionsOutput>(
  {
    typeVersionSummaries: s.optional(s.array(s.lazy(() => typeVersionSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      typeVersionSummaries: "TypeVersionSummaries",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
