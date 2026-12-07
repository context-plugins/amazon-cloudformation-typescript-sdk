import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specify the Hook failure mode for non-compliant resources in the followings ways. FAIL Stops
 * provisioning resources. WARN Allows provisioning to continue with a warning message.
 */
export const HookFailureModeStackEvent = {
  Fail: "FAIL",
  Warn: "WARN",
} as const;
export type HookFailureModeStackEvent =
  | (typeof HookFailureModeStackEvent)[keyof typeof HookFailureModeStackEvent]
  | (string & {});

export const hookFailureModeStackEventSchema: EnumSchema<HookFailureModeStackEvent> =
  s.enumOf<HookFailureModeStackEvent>(HookFailureModeStackEvent);
