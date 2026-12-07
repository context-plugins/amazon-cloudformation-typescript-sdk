import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stackInstanceSchema, type StackInstance } from "./stack-instance.js";

export type DescribeStackInstanceOutput = {
  stackInstance?: StackInstance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeStackInstanceOutputSchema: Schema<DescribeStackInstanceOutput> =
  s.object<DescribeStackInstanceOutput>(
    {
      stackInstance: s.optional(s.lazy(() => stackInstanceSchema)),
      _keysMap: {
        stackInstance: "StackInstance",
      },
    },
    { additionalProperties: s.json() },
  );
