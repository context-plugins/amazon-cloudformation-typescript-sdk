import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the extension to test. Conditional: You must specify Arn, or TypeName and Type. */
export const TypeVariantSjqdns = {
  Resource: "RESOURCE",
  Module: "MODULE",
  Hook: "HOOK",
} as const;
export type TypeVariantSjqdns = (typeof TypeVariantSjqdns)[keyof typeof TypeVariantSjqdns] | (string & {});

export const typeVariantSjqdnsSchema: EnumSchema<TypeVariantSjqdns> =
  s.enumOf<TypeVariantSjqdns>(TypeVariantSjqdns);
