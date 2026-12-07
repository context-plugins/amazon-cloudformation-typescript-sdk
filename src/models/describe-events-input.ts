import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventFilterSchema, type EventFilter } from "./event-filter.js";

export type DescribeEventsInput = {
  /**
   * The name or unique stack ID for which you want to retrieve events. If you specified the name of
   * a change set, specify the stack name or ID (ARN) of the change set you want to describe.
   */
  stackName?: string;
  /**
   * The name or Amazon Resource Name (ARN) of the change set for which you want to retrieve events.
   */
  changeSetName?: string;
  /** The unique identifier of the operation for which you want to retrieve events. */
  operationId?: string;
  filters?: EventFilter;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEventsInputSchema: Schema<DescribeEventsInput> = s.object<DescribeEventsInput>(
  {
    stackName: s.optional(s.string()),
    changeSetName: s.optional(s.string()),
    operationId: s.optional(s.string()),
    filters: s.optional(s.lazy(() => eventFilterSchema)),
    nextToken: s.optional(s.string()),
    _keysMap: {
      stackName: "StackName",
      changeSetName: "ChangeSetName",
      operationId: "OperationId",
      filters: "Filters",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
