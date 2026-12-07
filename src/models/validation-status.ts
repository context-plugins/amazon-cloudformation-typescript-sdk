import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the validation. */
export const ValidationStatus = {
  Failed: "FAILED",
  Skipped: "SKIPPED",
} as const;
export type ValidationStatus = (typeof ValidationStatus)[keyof typeof ValidationStatus] | (string & {});

export const validationStatusSchema: EnumSchema<ValidationStatus> =
  s.enumOf<ValidationStatus>(ValidationStatus);
