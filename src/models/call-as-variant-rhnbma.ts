import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * [Service-managed permissions] Specifies whether you are acting as an account administrator in the
 * management account or as a delegated administrator in a member account. By default, SELF is
 * specified. Use SELF for StackSets with self-managed permissions. If you are signed in to the
 * management account, specify SELF. If you are signed in to a delegated administrator account,
 * specify DELEGATED_ADMIN. Your Amazon Web Services account must be registered as a delegated
 * administrator in the management account. For more information, see Register a delegated
 * administrator in the CloudFormation User Gui
 */
export const CallAsVariantRhnbma = {
  Self: "SELF",
  DelegatedAdmin: "DELEGATED_ADMIN",
} as const;
export type CallAsVariantRhnbma =
  | (typeof CallAsVariantRhnbma)[keyof typeof CallAsVariantRhnbma]
  | (string & {});

export const callAsVariantRhnbmaSchema: EnumSchema<CallAsVariantRhnbma> =
  s.enumOf<CallAsVariantRhnbma>(CallAsVariantRhnbma);
