import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The scan type that you want to get summary information about. The default is FULL. */
export const ScanTypeFilter = {
  Full: "FULL",
  Partial: "PARTIAL",
} as const;
export type ScanTypeFilter = (typeof ScanTypeFilter)[keyof typeof ScanTypeFilter] | (string & {});

export const scanTypeFilterSchema: EnumSchema<ScanTypeFilter> = s.enumOf<ScanTypeFilter>(ScanTypeFilter);
