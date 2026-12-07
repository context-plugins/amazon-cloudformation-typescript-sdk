import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the Hook invocation. The following statuses are possible: HOOK_IN_PROGRESS: The
 * Hook is currently running. HOOK_COMPLETE_SUCCEEDED: The Hook completed successfully.
 * HOOK_COMPLETE_FAILED: The Hook completed but failed validation. HOOK_FAILED: The Hook encountered
 * an error during execution.
 */
export const StatusHookinprogress = {
  HookInProgress: "HOOK_IN_PROGRESS",
  HookCompleteSucceeded: "HOOK_COMPLETE_SUCCEEDED",
  HookCompleteFailed: "HOOK_COMPLETE_FAILED",
  HookFailed: "HOOK_FAILED",
} as const;
export type StatusHookinprogress =
  | (typeof StatusHookinprogress)[keyof typeof StatusHookinprogress]
  | (string & {});

export const statusHookinprogressSchema: EnumSchema<StatusHookinprogress> =
  s.enumOf<StatusHookinprogress>(StatusHookinprogress);
