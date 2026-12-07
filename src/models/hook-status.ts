import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the Hook invocation. */
export const HookStatus = {
  HookInProgress: "HOOK_IN_PROGRESS",
  HookCompleteSucceeded: "HOOK_COMPLETE_SUCCEEDED",
  HookCompleteFailed: "HOOK_COMPLETE_FAILED",
  HookFailed: "HOOK_FAILED",
} as const;
export type HookStatus = (typeof HookStatus)[keyof typeof HookStatus] | (string & {});

export const hookStatusSchema: EnumSchema<HookStatus> = s.enumOf<HookStatus>(HookStatus);
