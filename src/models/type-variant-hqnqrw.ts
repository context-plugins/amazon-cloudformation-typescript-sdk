import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The kind of extension. Conditional: You must specify either TypeName and Type, or Arn. */
export const TypeVariantHqnqrw = {
  Resource: "RESOURCE",
  Module: "MODULE",
  Hook: "HOOK",
} as const;
export type TypeVariantHqnqrw = (typeof TypeVariantHqnqrw)[keyof typeof TypeVariantHqnqrw] | (string & {});

export const typeVariantHqnqrwSchema: EnumSchema<TypeVariantHqnqrw> =
  s.enumOf<TypeVariantHqnqrw>(TypeVariantHqnqrw);
