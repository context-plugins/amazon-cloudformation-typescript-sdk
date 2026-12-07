import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Provides the status of the change set Hook. */
export const HookStatusStackEvent = {
  HookInProgress: "HOOK_IN_PROGRESS",
  HookCompleteSucceeded: "HOOK_COMPLETE_SUCCEEDED",
  HookCompleteFailed: "HOOK_COMPLETE_FAILED",
  HookFailed: "HOOK_FAILED",
} as const;
export type HookStatusStackEvent =
  | (typeof HookStatusStackEvent)[keyof typeof HookStatusStackEvent]
  | (string & {});

export const hookStatusStackEventSchema: EnumSchema<HookStatusStackEvent> =
  s.enumOf<HookStatusStackEvent>(HookStatusStackEvent);
