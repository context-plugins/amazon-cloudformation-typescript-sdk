import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The category of extensions to return. REGISTERED: Private extensions that have been registered
 * for this account and Region. ACTIVATED: Public extensions that have been activated for this
 * account and Region. THIRD_PARTY: Extensions available for use from publishers other than Amazon.
 * This includes: Private extensions registered in the account. Public extensions from publishers
 * other than Amazon, whether activated or not. AWS_TYPES: Extensions available for use from Amazon.
 */
export const Category = {
  Registered: "REGISTERED",
  Activated: "ACTIVATED",
  ThirdParty: "THIRD_PARTY",
  AwsTypes: "AWS_TYPES",
} as const;
export type Category = (typeof Category)[keyof typeof Category] | (string & {});

export const categorySchema: EnumSchema<Category> = s.enumOf<Category>(Category);
