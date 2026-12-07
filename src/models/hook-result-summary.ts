import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  failureModeVariantWqtarbSchema,
  type FailureModeVariantWqtarb,
} from "./failure-mode-variant-wqtarb.js";
import { invocationPointSchema, type InvocationPoint } from "./invocation-point.js";
import { statusHookinprogressSchema, type StatusHookinprogress } from "./status-hookinprogress.js";
import {
  targetTypeHookResultSummarySchema,
  type TargetTypeHookResultSummary,
} from "./target-type-hook-result-summary.js";

export type HookResultSummary = {
  /** The unique identifier for this Hook invocation result. */
  hookResultId?: string;
  /** The specific point in the provisioning process where the Hook is invoked. */
  invocationPoint?: InvocationPoint;
  /** The failure mode of the invocation. */
  failureMode?: FailureModeVariantWqtarb;
  /** The name of the Hook that was invoked. */
  typeName?: string;
  /** The version of the Hook that was invoked. */
  typeVersionId?: string;
  /** The version of the Hook configuration. */
  typeConfigurationVersionId?: string;
  /**
   * The status of the Hook invocation. The following statuses are possible: HOOK_IN_PROGRESS: The
   * Hook is currently running. HOOK_COMPLETE_SUCCEEDED: The Hook completed successfully.
   * HOOK_COMPLETE_FAILED: The Hook completed but failed validation. HOOK_FAILED: The Hook
   * encountered an error during execution.
   */
  status?: StatusHookinprogress;
  /**
   * A description of the Hook results status. For example, if the Hook result is in a failed state,
   * this may contain additional information for the failed state.
   */
  hookStatusReason?: string;
  /**
   * The timestamp when the Hook was invoked. Only shown in responses when the request does not
   * specify TargetType and TargetId filters.
   */
  invokedAt?: Date;
  /** The target type that the Hook was invoked against. */
  targetType?: TargetTypeHookResultSummary;
  /** The unique identifier of the Hook invocation target. */
  targetId?: string;
  /** The ARN of the Hook that was invoked. */
  typeArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the target stack or request token of the Cloud Control API
   * operation. Only shown in responses when the request does not specify TargetType and TargetId
   * filters.
   */
  hookExecutionTarget?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hookResultSummarySchema: Schema<HookResultSummary> = s.object<HookResultSummary>(
  {
    hookResultId: s.optional(s.string()),
    invocationPoint: s.optional(s.lazy(() => invocationPointSchema)),
    failureMode: s.optional(s.lazy(() => failureModeVariantWqtarbSchema)),
    typeName: s.optional(s.string()),
    typeVersionId: s.optional(s.string()),
    typeConfigurationVersionId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusHookinprogressSchema)),
    hookStatusReason: s.optional(s.string()),
    invokedAt: s.optional(s.dateTime()),
    targetType: s.optional(s.lazy(() => targetTypeHookResultSummarySchema)),
    targetId: s.optional(s.string()),
    typeArn: s.optional(s.string()),
    hookExecutionTarget: s.optional(s.string()),
    _keysMap: {
      hookResultId: "HookResultId",
      invocationPoint: "InvocationPoint",
      failureMode: "FailureMode",
      typeName: "TypeName",
      typeVersionId: "TypeVersionId",
      typeConfigurationVersionId: "TypeConfigurationVersionId",
      status: "Status",
      hookStatusReason: "HookStatusReason",
      invokedAt: "InvokedAt",
      targetType: "TargetType",
      targetId: "TargetId",
      typeArn: "TypeArn",
      hookExecutionTarget: "HookExecutionTarget",
    },
  },
  { additionalProperties: s.json() },
);
