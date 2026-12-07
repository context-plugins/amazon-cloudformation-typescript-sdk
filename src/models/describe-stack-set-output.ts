import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stackSetSchema, type StackSet } from "./stack-set.js";

export type DescribeStackSetOutput = {
  stackSet?: StackSet;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeStackSetOutputSchema: Schema<DescribeStackSetOutput> = s.object<DescribeStackSetOutput>(
  {
    stackSet: s.optional(s.lazy(() => stackSetSchema)),
    _keysMap: {
      stackSet: "StackSet",
    },
  },
  { additionalProperties: s.json() },
);
