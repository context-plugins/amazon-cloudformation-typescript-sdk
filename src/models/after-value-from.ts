import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the source of the after value. Valid value: TEMPLATE – The after value comes from the
 * new template. Only present for drift-aware change sets.
 */
export const AfterValueFrom = {
  Template: "TEMPLATE",
} as const;
export type AfterValueFrom = (typeof AfterValueFrom)[keyof typeof AfterValueFrom] | (string & {});

export const afterValueFromSchema: EnumSchema<AfterValueFrom> = s.enumOf<AfterValueFrom>(AfterValueFrom);
