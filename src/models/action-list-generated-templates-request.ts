import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionListGeneratedTemplatesRequest = {
  /** @default "ListGeneratedTemplates" */
  action?: "ListGeneratedTemplates";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /**
   * If the number of available results exceeds this maximum, the response includes a NextToken
   * value that you can use for the NextToken parameter to get the next set of results. By default
   * the ListGeneratedTemplates API action will return at most 50 results in each response. The
   * maximum value is 100.
   */
  maxResults?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionListGeneratedTemplatesRequestSchema: Schema<ActionListGeneratedTemplatesRequest> =
  s.object<ActionListGeneratedTemplatesRequest>(
    {
      action: s.defaulted(s.literal("ListGeneratedTemplates"), "ListGeneratedTemplates"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
