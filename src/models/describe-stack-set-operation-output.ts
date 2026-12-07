import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stackSetOperationSchema, type StackSetOperation } from "./stack-set-operation.js";

export type DescribeStackSetOperationOutput = {
  stackSetOperation?: StackSetOperation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeStackSetOperationOutputSchema: Schema<DescribeStackSetOperationOutput> =
  s.object<DescribeStackSetOperationOutput>(
    {
      stackSetOperation: s.optional(s.lazy(() => stackSetOperationSchema)),
      _keysMap: {
        stackSetOperation: "StackSetOperation",
      },
    },
    { additionalProperties: s.json() },
  );
