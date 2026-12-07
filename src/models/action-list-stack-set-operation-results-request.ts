import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { callAsVariantLzhhnhSchema, type CallAsVariantLzhhnh } from "./call-as-variant-lzhhnh.js";
import { operationResultFilterSchema, type OperationResultFilter } from "./operation-result-filter.js";

export type ActionListStackSetOperationResultsRequest = {
  /** @default "ListStackSetOperationResults" */
  action?: "ListStackSetOperationResults";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The name or unique ID of the StackSet that you want to get operation results for. */
  stackSetName: string;
  /** The ID of the StackSet operation. */
  operationId: string;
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
   * [Service-managed permissions] Specifies whether you are acting as an account administrator in
   * the organization's management account or as a delegated administrator in a member account. By
   * default, SELF is specified. Use SELF for StackSets with self-managed permissions. If you are
   * signed in to the management account, specify SELF. If you are signed in to a delegated
   * administrator account, specify DELEGATED_ADMIN. Your Amazon Web Services account must be
   * registered as a delegated administrator in the management account. For more information, see
   * Register a delegated administrator in the CloudFor
   */
  callAs?: CallAsVariantLzhhnh;
  /** The filter to apply to operation results. */
  filters?: OperationResultFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionListStackSetOperationResultsRequestSchema: Schema<ActionListStackSetOperationResultsRequest> =
  s.object<ActionListStackSetOperationResultsRequest>(
    {
      action: s.defaulted(s.literal("ListStackSetOperationResults"), "ListStackSetOperationResults"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackSetName: s.string(),
      operationId: s.string(),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      callAs: s.optional(s.lazy(() => callAsVariantLzhhnhSchema)),
      filters: s.optional(s.array(s.lazy(() => operationResultFilterSchema))),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackSetName: "StackSetName",
        operationId: "OperationId",
        nextToken: "NextToken",
        maxResults: "MaxResults",
        callAs: "CallAs",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
