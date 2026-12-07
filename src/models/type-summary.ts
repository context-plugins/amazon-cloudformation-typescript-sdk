import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { publisherIdentitySchema, type PublisherIdentity } from "./publisher-identity.js";
import { typeVariantZxrhxoSchema, type TypeVariantZxrhxo } from "./type-variant-zxrhxo.js";

export type TypeSummary = {
  /** The kind of extension. */
  type?: TypeVariantZxrhxo;
  /**
   * The name of the extension. If you specified a TypeNameAlias when you call the ActivateType API
   * operation in your account and Region, CloudFormation considers that alias as the type name.
   */
  typeName?: string;
  /**
   * The ID of the default version of the extension. The default version is used when the extension
   * version isn't specified. This applies only to private extensions you have registered in your
   * account. For public extensions, both those provided by Amazon and published by third parties,
   * CloudFormation returns null. For more information, see RegisterType. To set the default version
   * of an extension, use SetTypeDefaultVersion.
   */
  defaultVersionId?: string;
  /** The ARN of the extension. */
  typeArn?: string;
  /**
   * When the specified extension version was registered. This applies only to: Private extensions
   * you have registered in your account. For more information, see RegisterType. Public extensions
   * you have activated in your account with auto-update specified. For more information, see
   * ActivateType. For all other extension types, CloudFormation returns null.
   */
  lastUpdated?: Date;
  /** The description of the extension. */
  description?: string;
  /**
   * The ID of the extension publisher, if the extension is published by a third party. Extensions
   * published by Amazon don't return a publisher ID.
   */
  publisherId?: string;
  /**
   * For public extensions that have been activated for this account and Region, the type name of
   * the public extension. If you specified a TypeNameAlias when enabling the extension in this
   * account and Region, CloudFormation treats that alias as the extension's type name within the
   * account and Region, not the type name of the public extension. For more information, see Use
   * aliases to refer to extensions in the CloudFormation User Guide.
   */
  originalTypeName?: string;
  /**
   * For public extensions that have been activated for this account and Region, the version of the
   * public extension to be used for CloudFormation operations in this account and Region. How you
   * specified AutoUpdate when enabling the extension affects whether CloudFormation automatically
   * updates the extension in this account and Region when a new version is released. For more
   * information, see Automatically use new versions of extensions in the CloudFormation User Guide.
   */
  publicVersionNumber?: string;
  /**
   * For public extensions that have been activated for this account and Region, the latest version
   * of the public extension that is available. For any extensions other than activated third-party
   * extensions, CloudFormation returns null. How you specified AutoUpdate when enabling the
   * extension affects whether CloudFormation automatically updates the extension in this account
   * and Region when a new version is released. For more information, see Automatically use new
   * versions of extensions in the CloudFormation User Guide.
   */
  latestPublicVersion?: string;
  /**
   * The service used to verify the publisher identity. For more information, see Publishing
   * extensions to make them available for public use in the CloudFormation Command Line Interface
   * (CLI) User Guide.
   */
  publisherIdentity?: PublisherIdentity;
  /**
   * The publisher name, as defined in the public profile for that publisher in the service used to
   * verify the publisher identity.
   */
  publisherName?: string;
  /**
   * Whether the extension is activated for this account and Region. This applies only to
   * third-party public extensions. Extensions published by Amazon are activated by default.
   */
  isActivated?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const typeSummarySchema: Schema<TypeSummary> = s.object<TypeSummary>(
  {
    type: s.optional(s.lazy(() => typeVariantZxrhxoSchema)),
    typeName: s.optional(s.string()),
    defaultVersionId: s.optional(s.string()),
    typeArn: s.optional(s.string()),
    lastUpdated: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    publisherId: s.optional(s.string()),
    originalTypeName: s.optional(s.string()),
    publicVersionNumber: s.optional(s.string()),
    latestPublicVersion: s.optional(s.string()),
    publisherIdentity: s.optional(s.lazy(() => publisherIdentitySchema)),
    publisherName: s.optional(s.string()),
    isActivated: s.optional(s.boolean()),
    _keysMap: {
      type: "Type",
      typeName: "TypeName",
      defaultVersionId: "DefaultVersionId",
      typeArn: "TypeArn",
      lastUpdated: "LastUpdated",
      description: "Description",
      publisherId: "PublisherId",
      originalTypeName: "OriginalTypeName",
      publicVersionNumber: "PublicVersionNumber",
      latestPublicVersion: "LatestPublicVersion",
      publisherIdentity: "PublisherIdentity",
      publisherName: "PublisherName",
      isActivated: "IsActivated",
    },
  },
  { additionalProperties: s.json() },
);
