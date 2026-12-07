import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The scan type that has been completed. */
export const ScanType = {
  Full: "FULL",
  Partial: "PARTIAL",
} as const;
export type ScanType = (typeof ScanType)[keyof typeof ScanType] | (string & {});

export const scanTypeSchema: EnumSchema<ScanType> = s.enumOf<ScanType>(ScanType);
