import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scannedResourceSchema, type ScannedResource } from "./scanned-resource.js";

export type ListResourceScanRelatedResourcesOutput = {
  /**
   * List of up to MaxResults resources in the specified resource scan related to the specified
   * resources.
   */
  relatedResources?: ScannedResource[];
  /**
   * If the request doesn't return all the remaining results, NextToken is set to a token. To
   * retrieve the next set of results, call ListResourceScanRelatedResources again and use that
   * value for the NextToken parameter. If the request returns all results, NextToken is set to an
   * empty string.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listResourceScanRelatedResourcesOutputSchema: Schema<ListResourceScanRelatedResourcesOutput> =
  s.object<ListResourceScanRelatedResourcesOutput>(
    {
      relatedResources: s.optional(s.array(s.lazy(() => scannedResourceSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        relatedResources: "RelatedResources",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
