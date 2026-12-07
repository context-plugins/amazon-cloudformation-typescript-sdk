import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the Hook failure mode for non-compliant resources in the followings ways. FAIL Stops
 * provisioning resources. WARN Allows provisioning to continue with a warning message.
 */
export const FailureMode = {
  Fail: "FAIL",
  Warn: "WARN",
} as const;
export type FailureMode = (typeof FailureMode)[keyof typeof FailureMode] | (string & {});

export const failureModeSchema: EnumSchema<FailureMode> = s.enumOf<FailureMode>(FailureMode);
