import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  scannedResourceIdentifierSchema,
  type ScannedResourceIdentifier,
} from "./scanned-resource-identifier.js";

export type ActionListResourceScanRelatedResourcesRequest = {
  /** @default "ListResourceScanRelatedResources" */
  action?: "ListResourceScanRelatedResources";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The Amazon Resource Name (ARN) of the resource scan. */
  resourceScanId: string;
  /**
   * The list of resources for which you want to get the related resources. Up to 100 resources can
   * be provided.
   */
  resources: ScannedResourceIdentifier[];
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /**
   * If the number of available results exceeds this maximum, the response includes a NextToken
   * value that you can use for the NextToken parameter to get the next set of results. By default
   * the ListResourceScanRelatedResources API action will return up to 100 results in each response.
   * The maximum value is 100.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionListResourceScanRelatedResourcesRequestSchema: Schema<ActionListResourceScanRelatedResourcesRequest> =
  s.object<ActionListResourceScanRelatedResourcesRequest>(
    {
      action: s.defaulted(s.literal("ListResourceScanRelatedResources"), "ListResourceScanRelatedResources"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      resourceScanId: s.string(),
      resources: s.array(s.lazy(() => scannedResourceIdentifierSchema)),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        resourceScanId: "ResourceScanId",
        resources: "Resources",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
