import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scannedResourceSchema, type ScannedResource } from "./scanned-resource.js";

export type ListResourceScanResourcesOutput = {
  /**
   * List of up to MaxResults resources in the specified resource scan that match all of the
   * specified filters.
   */
  resources?: ScannedResource[];
  /**
   * If the request doesn't return all the remaining results, NextToken is set to a token. To
   * retrieve the next set of results, call ListResourceScanResources again and use that value for
   * the NextToken parameter. If the request returns all results, NextToken is set to an empty
   * string.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listResourceScanResourcesOutputSchema: Schema<ListResourceScanResourcesOutput> =
  s.object<ListResourceScanResourcesOutput>(
    {
      resources: s.optional(s.array(s.lazy(() => scannedResourceSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        resources: "Resources",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
