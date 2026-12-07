import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The kind of extension. */
export const TypeVariantZxrhxo = {
  Resource: "RESOURCE",
  Module: "MODULE",
  Hook: "HOOK",
} as const;
export type TypeVariantZxrhxo = (typeof TypeVariantZxrhxo)[keyof typeof TypeVariantZxrhxo] | (string & {});

export const typeVariantZxrhxoSchema: EnumSchema<TypeVariantZxrhxo> =
  s.enumOf<TypeVariantZxrhxo>(TypeVariantZxrhxo);
