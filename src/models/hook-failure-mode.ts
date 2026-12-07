import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies how Hook failures are handled. */
export const HookFailureMode = {
  Fail: "FAIL",
  Warn: "WARN",
} as const;
export type HookFailureMode = (typeof HookFailureMode)[keyof typeof HookFailureMode] | (string & {});

export const hookFailureModeSchema: EnumSchema<HookFailureMode> = s.enumOf<HookFailureMode>(HookFailureMode);
