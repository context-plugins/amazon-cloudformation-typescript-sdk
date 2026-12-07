import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  changeSetHookTargetDetailsSchema,
  type ChangeSetHookTargetDetails,
} from "./change-set-hook-target-details.js";
import { failureModeSchema, type FailureMode } from "./failure-mode.js";
import { invocationPointSchema, type InvocationPoint } from "./invocation-point.js";

export type ChangeSetHook = {
  /** The specific point in the provisioning process where the Hook is invoked. */
  invocationPoint?: InvocationPoint;
  /**
   * Specify the Hook failure mode for non-compliant resources in the followings ways. FAIL Stops
   * provisioning resources. WARN Allows provisioning to continue with a warning message.
   */
  failureMode?: FailureMode;
  /**
   * The unique name for your Hook. Specifies a three-part namespace for your Hook, with a
   * recommended pattern of Organization::Service::Hook. The following organization namespaces are
   * reserved and can't be used in your Hook type names: Alexa AMZN Amazon ASK AWS Custom Dev
   */
  typeName?: string;
  /** The version ID of the type specified. */
  typeVersionId?: string;
  /** The version ID of the type configuration. */
  typeConfigurationVersionId?: string;
  targetDetails?: ChangeSetHookTargetDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const changeSetHookSchema: Schema<ChangeSetHook> = s.object<ChangeSetHook>(
  {
    invocationPoint: s.optional(s.lazy(() => invocationPointSchema)),
    failureMode: s.optional(s.lazy(() => failureModeSchema)),
    typeName: s.optional(s.string()),
    typeVersionId: s.optional(s.string()),
    typeConfigurationVersionId: s.optional(s.string()),
    targetDetails: s.optional(s.lazy(() => changeSetHookTargetDetailsSchema)),
    _keysMap: {
      invocationPoint: "InvocationPoint",
      failureMode: "FailureMode",
      typeName: "TypeName",
      typeVersionId: "TypeVersionId",
      typeConfigurationVersionId: "TypeConfigurationVersionId",
      targetDetails: "TargetDetails",
    },
  },
  { additionalProperties: s.json() },
);
