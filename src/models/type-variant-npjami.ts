import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The kind of the extension. Conditional: You must specify either TypeName and Type, or Arn. */
export const TypeVariantNpjami = {
  Resource: "RESOURCE",
  Module: "MODULE",
  Hook: "HOOK",
} as const;
export type TypeVariantNpjami = (typeof TypeVariantNpjami)[keyof typeof TypeVariantNpjami] | (string & {});

export const typeVariantNpjamiSchema: EnumSchema<TypeVariantNpjami> =
  s.enumOf<TypeVariantNpjami>(TypeVariantNpjami);
