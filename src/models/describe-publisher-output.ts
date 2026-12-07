import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityProviderSchema, type IdentityProvider } from "./identity-provider.js";
import { publisherStatusSchema, type PublisherStatus } from "./publisher-status.js";

export type DescribePublisherOutput = {
  /** The ID of the extension publisher. */
  publisherId?: string;
  /** Whether the publisher is verified. Currently, all registered publishers are verified. */
  publisherStatus?: PublisherStatus;
  /**
   * The type of account used as the identity provider when registering this publisher with
   * CloudFormation.
   */
  identityProvider?: IdentityProvider;
  /** The URL to the publisher's profile with the identity provider. */
  publisherProfile?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePublisherOutputSchema: Schema<DescribePublisherOutput> =
  s.object<DescribePublisherOutput>(
    {
      publisherId: s.optional(s.string()),
      publisherStatus: s.optional(s.lazy(() => publisherStatusSchema)),
      identityProvider: s.optional(s.lazy(() => identityProviderSchema)),
      publisherProfile: s.optional(s.string()),
      _keysMap: {
        publisherId: "PublisherId",
        publisherStatus: "PublisherStatus",
        identityProvider: "IdentityProvider",
        publisherProfile: "PublisherProfile",
      },
    },
    { additionalProperties: s.json() },
  );
