import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scanTypeFilterSchema, type ScanTypeFilter } from "./scan-type-filter.js";

export type ActionListResourceScansRequest = {
  /** @default "ListResourceScans" */
  action?: "ListResourceScans";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /**
   * If the number of available results exceeds this maximum, the response includes a NextToken
   * value that you can use for the NextToken parameter to get the next set of results. The default
   * value is 10. The maximum value is 100.
   */
  maxResults?: number;
  /** The scan type that you want to get summary information about. The default is FULL. */
  scanTypeFilter?: ScanTypeFilter;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionListResourceScansRequestSchema: Schema<ActionListResourceScansRequest> =
  s.object<ActionListResourceScansRequest>(
    {
      action: s.defaulted(s.literal("ListResourceScans"), "ListResourceScans"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      scanTypeFilter: s.optional(s.lazy(() => scanTypeFilterSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        scanTypeFilter: "ScanTypeFilter",
      },
    },
    { additionalProperties: s.json() },
  );
