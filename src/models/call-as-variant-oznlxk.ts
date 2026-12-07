import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether you are acting as an account administrator in the organization's management
 * account or as a delegated administrator in a member account. By default, SELF is specified. Use
 * SELF for StackSets with self-managed permissions. If you are signed in to the management account,
 * specify SELF. If you are signed in to a delegated administrator account, specify DELEGATED_ADMIN.
 * Your Amazon Web Services account must be registered as a delegated administrator in the
 * management account. For more information, see Register a delegated administrator in the
 * CloudFormation User Guide.
 */
export const CallAsVariantOznlxk = {
  Self: "SELF",
  DelegatedAdmin: "DELEGATED_ADMIN",
} as const;
export type CallAsVariantOznlxk =
  | (typeof CallAsVariantOznlxk)[keyof typeof CallAsVariantOznlxk]
  | (string & {});

export const callAsVariantOznlxkSchema: EnumSchema<CallAsVariantOznlxk> =
  s.enumOf<CallAsVariantOznlxk>(CallAsVariantOznlxk);
