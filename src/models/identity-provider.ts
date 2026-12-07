import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of account used as the identity provider when registering this publisher with
 * CloudFormation.
 */
export const IdentityProvider = {
  AwsMarketplace: "AWS_Marketplace",
  GitHub: "GitHub",
  Bitbucket: "Bitbucket",
} as const;
export type IdentityProvider = (typeof IdentityProvider)[keyof typeof IdentityProvider] | (string & {});

export const identityProviderSchema: EnumSchema<IdentityProvider> =
  s.enumOf<IdentityProvider>(IdentityProvider);
