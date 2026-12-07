import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Filters results by the status of Hook invocations. Can only be used in combination with TypeArn.
 * Valid values are: HOOK_IN_PROGRESS: The Hook is currently running. HOOK_COMPLETE_SUCCEEDED: The
 * Hook completed successfully. HOOK_COMPLETE_FAILED: The Hook completed but failed validation.
 * HOOK_FAILED: The Hook encountered an error during execution.
 */
export const StatusHookcompletesucceeded = {
  HookInProgress: "HOOK_IN_PROGRESS",
  HookCompleteSucceeded: "HOOK_COMPLETE_SUCCEEDED",
  HookCompleteFailed: "HOOK_COMPLETE_FAILED",
  HookFailed: "HOOK_FAILED",
} as const;
export type StatusHookcompletesucceeded =
  | (typeof StatusHookcompletesucceeded)[keyof typeof StatusHookcompletesucceeded]
  | (string & {});

export const statusHookcompletesucceededSchema: EnumSchema<StatusHookcompletesucceeded> =
  s.enumOf<StatusHookcompletesucceeded>(StatusHookcompletesucceeded);
