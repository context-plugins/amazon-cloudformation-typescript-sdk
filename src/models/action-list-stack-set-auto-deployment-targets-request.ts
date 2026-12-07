import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { callAsVariantOznlxkSchema, type CallAsVariantOznlxk } from "./call-as-variant-oznlxk.js";

export type ActionListStackSetAutoDeploymentTargetsRequest = {
  /** @default "ListStackSetAutoDeploymentTargets" */
  action?: "ListStackSetAutoDeploymentTargets";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The name or unique ID of the StackSet that you want to get automatic deployment targets for.
   */
  stackSetName: string;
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
  /**
   * Specifies whether you are acting as an account administrator in the organization's management
   * account or as a delegated administrator in a member account. By default, SELF is specified. Use
   * SELF for StackSets with self-managed permissions. If you are signed in to the management
   * account, specify SELF. If you are signed in to a delegated administrator account, specify
   * DELEGATED_ADMIN. Your Amazon Web Services account must be registered as a delegated
   * administrator in the management account. For more information, see Register a delegated
   * administrator in the CloudFormation User Guide.
   */
  callAs?: CallAsVariantOznlxk;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionListStackSetAutoDeploymentTargetsRequestSchema: Schema<ActionListStackSetAutoDeploymentTargetsRequest> =
  s.object<ActionListStackSetAutoDeploymentTargetsRequest>(
    {
      action: s.defaulted(
        s.literal("ListStackSetAutoDeploymentTargets"),
        "ListStackSetAutoDeploymentTargets",
      ),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackSetName: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      callAs: s.optional(s.lazy(() => callAsVariantOznlxkSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackSetName: "StackSetName",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        callAs: "CallAs",
      },
    },
    { additionalProperties: s.json() },
  );
