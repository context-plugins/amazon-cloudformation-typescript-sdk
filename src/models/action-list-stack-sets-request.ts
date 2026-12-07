import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { callAsVariantRhnbmaSchema, type CallAsVariantRhnbma } from "./call-as-variant-rhnbma.js";
import { statusVariantJjftigSchema, type StatusVariantJjftig } from "./status-variant-jjftig.js";

export type ActionListStackSetsRequest = {
  /** @default "ListStackSets" */
  action?: "ListStackSets";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /**
   * The maximum number of results to be returned with a single call. If the number of available
   * results exceeds this maximum, the response includes a NextToken value that you can assign to
   * the NextToken request parameter to get the next set of results.
   */
  maxResults?: number;
  /** The status of the StackSets that you want to get summary information about. */
  status?: StatusVariantJjftig;
  /**
   * [Service-managed permissions] Specifies whether you are acting as an account administrator in
   * the management account or as a delegated administrator in a member account. By default, SELF is
   * specified. Use SELF for StackSets with self-managed permissions. If you are signed in to the
   * management account, specify SELF. If you are signed in to a delegated administrator account,
   * specify DELEGATED_ADMIN. Your Amazon Web Services account must be registered as a delegated
   * administrator in the management account. For more information, see Register a delegated
   * administrator in the CloudFormation User Gui
   */
  callAs?: CallAsVariantRhnbma;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionListStackSetsRequestSchema: Schema<ActionListStackSetsRequest> =
  s.object<ActionListStackSetsRequest>(
    {
      action: s.defaulted(s.literal("ListStackSets"), "ListStackSets"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      status: s.optional(s.lazy(() => statusVariantJjftigSchema)),
      callAs: s.optional(s.lazy(() => callAsVariantRhnbmaSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        status: "Status",
        callAs: "CallAs",
      },
    },
    { additionalProperties: s.json() },
  );
