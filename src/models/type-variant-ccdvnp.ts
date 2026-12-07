import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of extension. Conditional: You must specify ConfigurationArn, or Type and TypeName. */
export const TypeVariantCcdvnp = {
  Resource: "RESOURCE",
  Module: "MODULE",
  Hook: "HOOK",
} as const;
export type TypeVariantCcdvnp = (typeof TypeVariantCcdvnp)[keyof typeof TypeVariantCcdvnp] | (string & {});

export const typeVariantCcdvnpSchema: EnumSchema<TypeVariantCcdvnp> =
  s.enumOf<TypeVariantCcdvnp>(TypeVariantCcdvnp);
