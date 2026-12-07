import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { changeSetSummarySchema, type ChangeSetSummary } from "./change-set-summary.js";

export type ListChangeSetsOutput = {
  /**
   * A list of ChangeSetSummary structures that provides the ID and status of each change set for
   * the specified stack.
   */
  summaries?: ChangeSetSummary[];
  /**
   * If the output exceeds 1 MB, a string that identifies the next page of change sets. If there is
   * no additional page, this value is null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listChangeSetsOutputSchema: Schema<ListChangeSetsOutput> = s.object<ListChangeSetsOutput>(
  {
    summaries: s.optional(s.array(s.lazy(() => changeSetSummarySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      summaries: "Summaries",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
