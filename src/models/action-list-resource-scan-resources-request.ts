import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionListResourceScanResourcesRequest = {
  /** @default "ListResourceScanResources" */
  action?: "ListResourceScanResources";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The Amazon Resource Name (ARN) of the resource scan. */
  resourceScanId: string;
  /**
   * If specified, the returned resources will have the specified resource identifier (or one of
   * them in the case where the resource has multiple identifiers).
   */
  resourceIdentifier?: string;
  /**
   * If specified, the returned resources will be of any of the resource types with the specified
   * prefix.
   */
  resourceTypePrefix?: string;
  /** If specified, the returned resources will have a matching tag key. */
  tagKey?: string;
  /** If specified, the returned resources will have a matching tag value. */
  tagValue?: string;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /**
   * If the number of available results exceeds this maximum, the response includes a NextToken
   * value that you can use for the NextToken parameter to get the next set of results. By default
   * the ListResourceScanResources API action will return at most 100 results in each response. The
   * maximum value is 100.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionListResourceScanResourcesRequestSchema: Schema<ActionListResourceScanResourcesRequest> =
  s.object<ActionListResourceScanResourcesRequest>(
    {
      action: s.defaulted(s.literal("ListResourceScanResources"), "ListResourceScanResources"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      resourceScanId: s.string(),
      resourceIdentifier: s.optional(s.string()),
      resourceTypePrefix: s.optional(s.string()),
      tagKey: s.optional(s.string()),
      tagValue: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        resourceScanId: "ResourceScanId",
        resourceIdentifier: "ResourceIdentifier",
        resourceTypePrefix: "ResourceTypePrefix",
        tagKey: "TagKey",
        tagValue: "TagValue",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
