import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountFilterTypeSchema, type AccountFilterType } from "./account-filter-type.js";

export type DeploymentTargets = {
  /**
   * The Amazon Web Services account IDs where you want to perform stack operations. How these
   * accounts are used depends on the AccountFilterType property. If you have many account numbers,
   * you can provide those accounts using the AccountsUrl property instead.
   */
  accounts?: string[];
  /**
   * The Amazon S3 URL path to a file that contains a list of Amazon Web Services account IDs. The
   * file format must be either .csv or .txt, and the data can be comma-separated or
   * new-line-separated. There is currently a 10MB limit for the data (approximately 800,000
   * accounts). This property serves the same purpose as Accounts but allows you to specify a large
   * number of accounts.
   */
  accountsUrl?: string;
  /**
   * The organization root ID or organizational unit (OU) IDs where you want to perform stack
   * operations. CloudFormation will perform operations on accounts within these OUs and their child
   * OUs.
   */
  organizationalUnitIds?: string[];
  /**
   * Refines which accounts will have stack operations performed on them by specifying how to use
   * the Accounts and OrganizationalUnitIds properties together. The following values determine how
   * CloudFormation selects target accounts: INTERSECTION: Performs stack operations only on
   * specific individual accounts within the selected OUs. Only accounts that are both specified in
   * the Accounts property and belong to the specified OUs will be targeted. DIFFERENCE: Performs
   * stack operations on all accounts in the selected OUs except for specific accounts listed in the
   * Accounts property. This enables you to e
   */
  accountFilterType?: AccountFilterType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentTargetsSchema: Schema<DeploymentTargets> = s.object<DeploymentTargets>(
  {
    accounts: s.optional(s.array(s.string())),
    accountsUrl: s.optional(s.string()),
    organizationalUnitIds: s.optional(s.array(s.string())),
    accountFilterType: s.optional(s.lazy(() => accountFilterTypeSchema)),
    _keysMap: {
      accounts: "Accounts",
      accountsUrl: "AccountsUrl",
      organizationalUnitIds: "OrganizationalUnitIds",
      accountFilterType: "AccountFilterType",
    },
  },
  { additionalProperties: s.json() },
);
