import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { callAsVariantPjzfouSchema, type CallAsVariantPjzfou } from "./call-as-variant-pjzfou.js";

export type ActionStopStackSetOperationRequest = {
  /** @default "StopStackSetOperation" */
  action?: "StopStackSetOperation";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The name or unique ID of the StackSet that you want to stop the operation for. */
  stackSetName: string;
  /** The ID of the stack operation. */
  operationId: string;
  /**
   * Specifies whether you are acting as an account administrator in the organization's management
   * account or as a delegated administrator in a member account. Valid only if the StackSet uses
   * service-managed permissions. By default, SELF is specified. Use SELF for StackSets with
   * self-managed permissions. If you are signed in to the management account, specify SELF. If you
   * are signed in to a delegated administrator account, specify DELEGATED_ADMIN. Your Amazon Web
   * Services account must be registered as a delegated administrator in the management account. For
   * more information, see Register a delegate
   */
  callAs?: CallAsVariantPjzfou;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionStopStackSetOperationRequestSchema: Schema<ActionStopStackSetOperationRequest> =
  s.object<ActionStopStackSetOperationRequest>(
    {
      action: s.defaulted(s.literal("StopStackSetOperation"), "StopStackSetOperation"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackSetName: s.string(),
      operationId: s.string(),
      callAs: s.optional(s.lazy(() => callAsVariantPjzfouSchema)),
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
