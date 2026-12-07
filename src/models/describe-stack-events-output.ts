import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stackEventSchema, type StackEvent } from "./stack-event.js";

export type DescribeStackEventsOutput = {
  /** A list of StackEvents structures. */
  stackEvents?: StackEvent[];
  /**
   * If the output exceeds 1 MB in size, a string that identifies the next page of events. If no
   * additional page exists, this value is null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeStackEventsOutputSchema: Schema<DescribeStackEventsOutput> =
  s.object<DescribeStackEventsOutput>(
    {
      stackEvents: s.optional(s.array(s.lazy(() => stackEventSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        stackEvents: "StackEvents",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
