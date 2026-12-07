import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeAccountLimitsInput = {
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAccountLimitsInputSchema: Schema<DescribeAccountLimitsInput> =
  s.object<DescribeAccountLimitsInput>(
    {
      nextToken: s.optional(s.string()),
      _keysMap: {
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
