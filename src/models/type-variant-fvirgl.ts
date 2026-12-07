import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of extension. */
export const TypeVariantFvirgl = {
  Resource: "RESOURCE",
  Module: "MODULE",
  Hook: "HOOK",
} as const;
export type TypeVariantFvirgl = (typeof TypeVariantFvirgl)[keyof typeof TypeVariantFvirgl] | (string & {});

export const typeVariantFvirglSchema: EnumSchema<TypeVariantFvirgl> =
  s.enumOf<TypeVariantFvirgl>(TypeVariantFvirgl);
