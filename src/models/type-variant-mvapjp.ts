import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The extension type. Conditional: You must specify either Arn, or TypeName and Type. */
export const TypeVariantMvapjp = {
  Resource: "RESOURCE",
  Module: "MODULE",
  Hook: "HOOK",
} as const;
export type TypeVariantMvapjp = (typeof TypeVariantMvapjp)[keyof typeof TypeVariantMvapjp] | (string & {});

export const typeVariantMvapjpSchema: EnumSchema<TypeVariantMvapjp> =
  s.enumOf<TypeVariantMvapjp>(TypeVariantMvapjp);
