import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { callAsVariantLzhhnhSchema, type CallAsVariantLzhhnh } from "./call-as-variant-lzhhnh.js";

export type ActionDescribeStackSetOperationRequest = {
  /** @default "DescribeStackSetOperation" */
  action?: "DescribeStackSetOperation";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The name or the unique stack ID of the StackSet for the stack operation. */
  stackSetName: string;
  /** The unique ID of the StackSet operation. */
  operationId: string;
  /**
   * [Service-managed permissions] Specifies whether you are acting as an account administrator in
   * the organization's management account or as a delegated administrator in a member account. By
   * default, SELF is specified. Use SELF for StackSets with self-managed permissions. If you are
   * signed in to the management account, specify SELF. If you are signed in to a delegated
   * administrator account, specify DELEGATED_ADMIN. Your Amazon Web Services account must be
   * registered as a delegated administrator in the management account. For more information, see
   * Register a delegated administrator in the CloudFor
   */
  callAs?: CallAsVariantLzhhnh;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeStackSetOperationRequestSchema: Schema<ActionDescribeStackSetOperationRequest> =
  s.object<ActionDescribeStackSetOperationRequest>(
    {
      action: s.defaulted(s.literal("DescribeStackSetOperation"), "DescribeStackSetOperation"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackSetName: s.string(),
      operationId: s.string(),
      callAs: s.optional(s.lazy(() => callAsVariantLzhhnhSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackSetName: "StackSetName",
        operationId: "OperationId",
        callAs: "CallAs",
      },
    },
    { additionalProperties: s.json() },
  );
