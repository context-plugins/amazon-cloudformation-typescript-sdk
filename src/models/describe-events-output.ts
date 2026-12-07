import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operationEventSchema, type OperationEvent } from "./operation-event.js";

export type DescribeEventsOutput = {
  /** A list of operation events that match the specified criteria. */
  operationEvents?: OperationEvent[];
  /**
   * If the request doesn't return all the remaining results, NextToken is set to a token. To
   * retrieve the next set of results, call DescribeEvents again and assign that token to the
   * request object's NextToken parameter. If the request returns all results, NextToken is set to
   * null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEventsOutputSchema: Schema<DescribeEventsOutput> = s.object<DescribeEventsOutput>(
  {
    operationEvents: s.optional(s.array(s.lazy(() => operationEventSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      operationEvents: "OperationEvents",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
