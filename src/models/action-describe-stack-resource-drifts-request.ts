import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stackResourceDriftStatusFilterSchema,
  type StackResourceDriftStatusFilter,
} from "./stack-resource-drift-status-filter.js";

export type ActionDescribeStackResourceDriftsRequest = {
  /** @default "DescribeStackResourceDrifts" */
  action?: "DescribeStackResourceDrifts";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The name of the stack for which you want drift information. */
  stackName: string;
  /**
   * The resource drift status values to use as filters for the resource drift results returned.
   * DELETED: The resource differs from its expected template configuration in that the resource has
   * been deleted. MODIFIED: One or more resource properties differ from their expected template
   * values. IN_SYNC: The resource's actual configuration matches its expected template
   * configuration. NOT_CHECKED: CloudFormation doesn't currently return this value. UNKNOWN:
   * CloudFormation could not run drift detection for the resource.
   */
  stackResourceDriftStatusFilters?: StackResourceDriftStatusFilter[];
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeStackResourceDriftsRequestSchema: Schema<ActionDescribeStackResourceDriftsRequest> =
  s.object<ActionDescribeStackResourceDriftsRequest>(
    {
      action: s.defaulted(s.literal("DescribeStackResourceDrifts"), "DescribeStackResourceDrifts"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackName: s.string(),
      stackResourceDriftStatusFilters: s.optional(
        s.array(s.lazy(() => stackResourceDriftStatusFilterSchema)),
      ),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackName: "StackName",
        stackResourceDriftStatusFilters: "StackResourceDriftStatusFilters",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
