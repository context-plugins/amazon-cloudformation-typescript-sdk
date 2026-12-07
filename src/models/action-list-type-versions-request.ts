import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deprecatedStatusSchema, type DeprecatedStatus } from "./deprecated-status.js";
import { typeVariantNpjamiSchema, type TypeVariantNpjami } from "./type-variant-npjami.js";

export type ActionListTypeVersionsRequest = {
  /** @default "ListTypeVersions" */
  action?: "ListTypeVersions";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The kind of the extension. Conditional: You must specify either TypeName and Type, or Arn. */
  type?: TypeVariantNpjami;
  /**
   * The name of the extension for which you want version summary information. Conditional: You must
   * specify either TypeName and Type, or Arn.
   */
  typeName?: string;
  /**
   * The Amazon Resource Name (ARN) of the extension for which you want version summary information.
   * Conditional: You must specify either TypeName and Type, or Arn.
   */
  arn?: string;
  /**
   * The maximum number of results to be returned with a single call. If the number of available
   * results exceeds this maximum, the response includes a NextToken value that you can assign to
   * the NextToken request parameter to get the next set of results.
   */
  maxResults?: number;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /**
   * The deprecation status of the extension versions that you want to get summary information
   * about. Valid values include: LIVE: The extension version is registered and can be used in
   * CloudFormation operations, dependent on its provisioning behavior and visibility scope.
   * DEPRECATED: The extension version has been deregistered and can no longer be used in
   * CloudFormation operations. The default is LIVE.
   */
  deprecatedStatus?: DeprecatedStatus;
  /**
   * The publisher ID of the extension publisher. Extensions published by Amazon aren't assigned a
   * publisher ID.
   */
  publisherId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionListTypeVersionsRequestSchema: Schema<ActionListTypeVersionsRequest> =
  s.object<ActionListTypeVersionsRequest>(
    {
      action: s.defaulted(s.literal("ListTypeVersions"), "ListTypeVersions"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      type: s.optional(s.lazy(() => typeVariantNpjamiSchema)),
      typeName: s.optional(s.string()),
      arn: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      deprecatedStatus: s.optional(s.lazy(() => deprecatedStatusSchema)),
      publisherId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        type: "Type",
        typeName: "TypeName",
        arn: "Arn",
        maxResults: "MaxResults",
        nextToken: "NextToken",
        deprecatedStatus: "DeprecatedStatus",
        publisherId: "PublisherId",
      },
    },
    { additionalProperties: s.json() },
  );
