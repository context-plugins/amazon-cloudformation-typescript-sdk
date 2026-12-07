import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * [Service-managed permissions] Specifies whether you are acting as an account administrator in the
 * organization's management account or as a delegated administrator in a member account. By
 * default, SELF is specified. Use SELF for StackSets with self-managed permissions. If you are
 * signed in to the management account, specify SELF. If you are signed in to a delegated
 * administrator account, specify DELEGATED_ADMIN. Your Amazon Web Services account must be
 * registered as a delegated administrator in the management account. For more information, see
 * Register a delegated administrator in the CloudFor
 */
export const CallAsVariantLzhhnh = {
  Self: "SELF",
  DelegatedAdmin: "DELEGATED_ADMIN",
} as const;
export type CallAsVariantLzhhnh =
  | (typeof CallAsVariantLzhhnh)[keyof typeof CallAsVariantLzhhnh]
  | (string & {});

export const callAsVariantLzhhnhSchema: EnumSchema<CallAsVariantLzhhnh> =
  s.enumOf<CallAsVariantLzhhnh>(CallAsVariantLzhhnh);
