import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether you are acting as an account administrator in the organization's management
 * account or as a delegated administrator in a member account. Valid only if the StackSet uses
 * service-managed permissions. By default, SELF is specified. Use SELF for StackSets with
 * self-managed permissions. If you are signed in to the management account, specify SELF. If you
 * are signed in to a delegated administrator account, specify DELEGATED_ADMIN. Your Amazon Web
 * Services account must be registered as a delegated administrator in the management account. For
 * more information, see Register a delegate
 */
export const CallAsVariantPjzfou = {
  Self: "SELF",
  DelegatedAdmin: "DELEGATED_ADMIN",
} as const;
export type CallAsVariantPjzfou =
  | (typeof CallAsVariantPjzfou)[keyof typeof CallAsVariantPjzfou]
  | (string & {});

export const callAsVariantPjzfouSchema: EnumSchema<CallAsVariantPjzfou> =
  s.enumOf<CallAsVariantPjzfou>(CallAsVariantPjzfou);
