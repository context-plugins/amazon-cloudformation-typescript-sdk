import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Additional status information about the operation. */
export const DetailedStatus = {
  ConfigurationComplete: "CONFIGURATION_COMPLETE",
  ValidationFailed: "VALIDATION_FAILED",
} as const;
export type DetailedStatus = (typeof DetailedStatus)[keyof typeof DetailedStatus] | (string & {});

export const detailedStatusSchema: EnumSchema<DetailedStatus> = s.enumOf<DetailedStatus>(DetailedStatus);
