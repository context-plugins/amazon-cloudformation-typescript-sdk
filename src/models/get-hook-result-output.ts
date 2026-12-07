import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { annotationSchema, type Annotation } from "./annotation.js";
import {
  failureModeVariantWqtarbSchema,
  type FailureModeVariantWqtarb,
} from "./failure-mode-variant-wqtarb.js";
import { hookTargetSchema, type HookTarget } from "./hook-target.js";
import { invocationPointSchema, type InvocationPoint } from "./invocation-point.js";
import { statusHookinprogressSchema, type StatusHookinprogress } from "./status-hookinprogress.js";

export type GetHookResultOutput = {
  /** The unique identifier of the Hook result. */
  hookResultId?: string;
  /** The specific point in the provisioning process where the Hook is invoked. */
  invocationPoint?: InvocationPoint;
  /** The failure mode of the invocation. */
  failureMode?: FailureModeVariantWqtarb;
  /** The name of the Hook that was invoked. */
  typeName?: string;
  /**
   * The original public type name of the Hook when an alias is used. For example, if you activate
   * AWS::Hooks::GuardHook with alias MyCompany::Custom::GuardHook, then TypeName will be
   * MyCompany::Custom::GuardHook and OriginalTypeName will be AWS::Hooks::GuardHook.
   */
  originalTypeName?: string;
  /** The version identifier of the Hook that was invoked. */
  typeVersionId?: string;
  /** The version identifier of the Hook configuration data that was used during invocation. */
  typeConfigurationVersionId?: string;
  /** The Amazon Resource Name (ARN) of the Hook. */
  typeArn?: string;
  /**
   * The status of the Hook invocation. The following statuses are possible: HOOK_IN_PROGRESS: The
   * Hook is currently running. HOOK_COMPLETE_SUCCEEDED: The Hook completed successfully.
   * HOOK_COMPLETE_FAILED: The Hook completed but failed validation. HOOK_FAILED: The Hook
   * encountered an error during execution.
   */
  status?: StatusHookinprogress;
  /** A message that provides additional details about the Hook invocation status. */
  hookStatusReason?: string;
  /** The timestamp when the Hook was invoked. */
  invokedAt?: Date;
  target?: HookTarget;
  /**
   * A list of objects with additional information and guidance that can help you resolve a failed
   * Hook invocation.
   */
  annotations?: Annotation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getHookResultOutputSchema: Schema<GetHookResultOutput> = s.object<GetHookResultOutput>(
  {
    hookResultId: s.optional(s.string()),
    invocationPoint: s.optional(s.lazy(() => invocationPointSchema)),
    failureMode: s.optional(s.lazy(() => failureModeVariantWqtarbSchema)),
    typeName: s.optional(s.string()),
    originalTypeName: s.optional(s.string()),
    typeVersionId: s.optional(s.string()),
    typeConfigurationVersionId: s.optional(s.string()),
    typeArn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusHookinprogressSchema)),
    hookStatusReason: s.optional(s.string()),
    invokedAt: s.optional(s.dateTime()),
    target: s.optional(s.lazy(() => hookTargetSchema)),
    annotations: s.optional(s.array(s.lazy(() => annotationSchema))),
    _keysMap: {
      hookResultId: "HookResultId",
      invocationPoint: "InvocationPoint",
      failureMode: "FailureMode",
      typeName: "TypeName",
      originalTypeName: "OriginalTypeName",
      typeVersionId: "TypeVersionId",
      typeConfigurationVersionId: "TypeConfigurationVersionId",
      typeArn: "TypeArn",
      status: "Status",
      hookStatusReason: "HookStatusReason",
      invokedAt: "InvokedAt",
      target: "Target",
      annotations: "Annotations",
    },
  },
  { additionalProperties: s.json() },
);
