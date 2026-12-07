import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The scope at which the extensions are visible and usable in CloudFormation operations. Valid
 * values include: PRIVATE: Extensions that are visible and usable within this account and Region.
 * This includes: Private extensions you have registered in this account and Region. Public
 * extensions that you have activated in this account and Region. PUBLIC: Extensions that are
 * publicly visible and available to be activated within any Amazon Web Services account. This
 * includes extensions from Amazon Web Services and third-party publishers. The default is PRIVATE.
 */
export const VisibilityVariantYbdiho = {
  Public: "PUBLIC",
  Private: "PRIVATE",
} as const;
export type VisibilityVariantYbdiho =
  | (typeof VisibilityVariantYbdiho)[keyof typeof VisibilityVariantYbdiho]
  | (string & {});

export const visibilityVariantYbdihoSchema: EnumSchema<VisibilityVariantYbdiho> =
  s.enumOf<VisibilityVariantYbdiho>(VisibilityVariantYbdiho);
