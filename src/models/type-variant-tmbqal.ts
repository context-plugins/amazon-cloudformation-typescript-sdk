import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the extension. Conditional: You must specify Arn, or TypeName and Type. */
export const TypeVariantTmbqal = {
  Resource: "RESOURCE",
  Module: "MODULE",
  Hook: "HOOK",
} as const;
export type TypeVariantTmbqal = (typeof TypeVariantTmbqal)[keyof typeof TypeVariantTmbqal] | (string & {});

export const typeVariantTmbqalSchema: EnumSchema<TypeVariantTmbqal> =
  s.enumOf<TypeVariantTmbqal>(TypeVariantTmbqal);
