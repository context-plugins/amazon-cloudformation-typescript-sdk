import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stackResourceDetailSchema, type StackResourceDetail } from "./stack-resource-detail.js";

export type DescribeStackResourceOutput = {
  stackResourceDetail?: StackResourceDetail;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeStackResourceOutputSchema: Schema<DescribeStackResourceOutput> =
  s.object<DescribeStackResourceOutput>(
    {
      stackResourceDetail: s.optional(s.lazy(() => stackResourceDetailSchema)),
      _keysMap: {
        stackResourceDetail: "StackResourceDetail",
      },
    },
    { additionalProperties: s.json() },
  );
