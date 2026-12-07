import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The service used to verify the publisher identity. For more information, see Publishing
 * extensions to make them available for public use in the CloudFormation Command Line Interface
 * (CLI) User Guide.
 */
export const PublisherIdentity = {
  AwsMarketplace: "AWS_Marketplace",
  GitHub: "GitHub",
  Bitbucket: "Bitbucket",
} as const;
export type PublisherIdentity = (typeof PublisherIdentity)[keyof typeof PublisherIdentity] | (string & {});

export const publisherIdentitySchema: EnumSchema<PublisherIdentity> =
  s.enumOf<PublisherIdentity>(PublisherIdentity);
