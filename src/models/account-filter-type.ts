import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Refines which accounts will have stack operations performed on them by specifying how to use the
 * Accounts and OrganizationalUnitIds properties together. The following values determine how
 * CloudFormation selects target accounts: INTERSECTION: Performs stack operations only on specific
 * individual accounts within the selected OUs. Only accounts that are both specified in the
 * Accounts property and belong to the specified OUs will be targeted. DIFFERENCE: Performs stack
 * operations on all accounts in the selected OUs except for specific accounts listed in the
 * Accounts property. This enables you to e
 */
export const AccountFilterType = {
  None: "NONE",
  Intersection: "INTERSECTION",
  Difference: "DIFFERENCE",
  Union: "UNION",
} as const;
export type AccountFilterType = (typeof AccountFilterType)[keyof typeof AccountFilterType] | (string & {});

export const accountFilterTypeSchema: EnumSchema<AccountFilterType> =
  s.enumOf<AccountFilterType>(AccountFilterType);
