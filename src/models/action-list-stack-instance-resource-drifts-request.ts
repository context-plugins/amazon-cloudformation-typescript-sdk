import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { callAsVariantLzhhnhSchema, type CallAsVariantLzhhnh } from "./call-as-variant-lzhhnh.js";
import {
  stackInstanceResourceDriftStatusSchema,
  type StackInstanceResourceDriftStatus,
} from "./stack-instance-resource-drift-status.js";

export type ActionListStackInstanceResourceDriftsRequest = {
  /** @default "ListStackInstanceResourceDrifts" */
  action?: "ListStackInstanceResourceDrifts";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The name or unique ID of the StackSet that you want to list drifted resources for. */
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
   * The resource drift status of the stack instance. DELETED: The resource differs from its
   * expected template configuration in that the resource has been deleted. MODIFIED: One or more
   * resource properties differ from their expected template values. IN_SYNC: The resource's actual
   * configuration matches its expected template configuration. NOT_CHECKED: CloudFormation doesn't
   * currently return this value.
   */
  stackInstanceResourceDriftStatuses?: StackInstanceResourceDriftStatus[];
  /** The name of the Amazon Web Services account that you want to list resource drifts for. */
  stackInstanceAccount: string;
  /** The name of the Region where you want to list resource drifts. */
  stackInstanceRegion: string;
  /** The unique ID of the drift operation. */
  operationId: string;
  /**
   * [Service-managed permissions] Specifies whether you are acting as an account administrator in
   * the organization's management account or as a delegated administrator in a member account. By
   * default, SELF is specified. Use SELF for StackSets with self-managed permissions. If you are
   * signed in to the management account, specify SELF. If you are signed in to a delegated
   * administrator account, specify DELEGATED_ADMIN. Your Amazon Web Services account must be
   * registered as a delegated administrator in the management account. For more information, see
   * Register a delegated administrator in the CloudFor
   */
  callAs?: CallAsVariantLzhhnh;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionListStackInstanceResourceDriftsRequestSchema: Schema<ActionListStackInstanceResourceDriftsRequest> =
  s.object<ActionListStackInstanceResourceDriftsRequest>(
    {
      action: s.defaulted(s.literal("ListStackInstanceResourceDrifts"), "ListStackInstanceResourceDrifts"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackSetName: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      stackInstanceResourceDriftStatuses: s.optional(
        s.array(s.lazy(() => stackInstanceResourceDriftStatusSchema)),
      ),
      stackInstanceAccount: s.string(),
      stackInstanceRegion: s.string(),
      operationId: s.string(),
      callAs: s.optional(s.lazy(() => callAsVariantLzhhnhSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackSetName: "StackSetName",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        stackInstanceResourceDriftStatuses: "StackInstanceResourceDriftStatuses",
        stackInstanceAccount: "StackInstanceAccount",
        stackInstanceRegion: "StackInstanceRegion",
        operationId: "OperationId",
        callAs: "CallAs",
      },
    },
    { additionalProperties: s.json() },
  );
