import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { callAsSchema, type CallAs } from "./call-as.js";

export type DescribeOrganizationsAccessInput = {
  /**
   * [Service-managed permissions] Specifies whether you are acting as an account administrator in
   * the organization's management account or as a delegated administrator in a member account. By
   * default, SELF is specified. If you are signed in to the management account, specify SELF. If
   * you are signed in to a delegated administrator account, specify DELEGATED_ADMIN. Your Amazon
   * Web Services account must be registered as a delegated administrator in the management account.
   * For more information, see Register a delegated administrator in the CloudFormation User Guide.
   */
  callAs?: CallAs;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeOrganizationsAccessInputSchema: Schema<DescribeOrganizationsAccessInput> =
  s.object<DescribeOrganizationsAccessInput>(
    {
      callAs: s.optional(s.lazy(() => callAsSchema)),
      _keysMap: {
        callAs: "CallAs",
      },
    },
    { additionalProperties: s.json() },
  );
