import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies how validation failures are handled. */
export const ValidationFailureMode = {
  Fail: "FAIL",
  Warn: "WARN",
} as const;
export type ValidationFailureMode =
  | (typeof ValidationFailureMode)[keyof typeof ValidationFailureMode]
  | (string & {});

export const validationFailureModeSchema: EnumSchema<ValidationFailureMode> =
  s.enumOf<ValidationFailureMode>(ValidationFailureMode);
