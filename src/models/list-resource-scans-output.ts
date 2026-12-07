import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceScanSummarySchema, type ResourceScanSummary } from "./resource-scan-summary.js";

export type ListResourceScansOutput = {
  /** The list of scans returned. */
  resourceScanSummaries?: ResourceScanSummary[];
  /**
   * If the request doesn't return all the remaining results, NextToken is set to a token. To
   * retrieve the next set of results, call ListResourceScans again and use that value for the
   * NextToken parameter. If the request returns all results, NextToken is set to an empty string.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listResourceScansOutputSchema: Schema<ListResourceScansOutput> =
  s.object<ListResourceScansOutput>(
    {
      resourceScanSummaries: s.optional(s.array(s.lazy(() => resourceScanSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        resourceScanSummaries: "ResourceScanSummaries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
