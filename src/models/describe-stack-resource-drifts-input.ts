import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stackResourceDriftStatusFilterSchema,
  type StackResourceDriftStatusFilter,
} from "./stack-resource-drift-status-filter.js";

export type DescribeStackResourceDriftsInput = {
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

export const describeStackResourceDriftsInputSchema: Schema<DescribeStackResourceDriftsInput> =
  s.object<DescribeStackResourceDriftsInput>(
    {
      stackName: s.string(),
      stackResourceDriftStatusFilters: s.optional(
        s.array(s.lazy(() => stackResourceDriftStatusFilterSchema)),
      ),
      nextToken: s.optional(s.string()),
      maxResults: s.optional(s.int()),
      _keysMap: {
        stackName: "StackName",
        stackResourceDriftStatusFilters: "StackResourceDriftStatusFilters",
        nextToken: "NextToken",
        maxResults: "MaxResults",
      },
    },
    { additionalProperties: s.json() },
  );
