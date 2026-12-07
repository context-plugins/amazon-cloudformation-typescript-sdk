import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountLimitSchema, type AccountLimit } from "./account-limit.js";

export type DescribeAccountLimitsOutput = {
  /**
   * An account limit structure that contain a list of CloudFormation account limits and their
   * values.
   */
  accountLimits?: AccountLimit[];
  /**
   * If the output exceeds 1 MB in size, a string that identifies the next page of limits. If no
   * additional page exists, this value is null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeAccountLimitsOutputSchema: Schema<DescribeAccountLimitsOutput> =
  s.object<DescribeAccountLimitsOutput>(
    {
      accountLimits: s.optional(s.array(s.lazy(() => accountLimitSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        accountLimits: "AccountLimits",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
