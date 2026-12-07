import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deprecatedStatusAwsCloudFormationTypeApiSchema,
  type DeprecatedStatusAwsCloudFormationTypeApi,
} from "./deprecated-status-aws-cloud-formation-type-api.js";
import { loggingConfigSchema, type LoggingConfig } from "./logging-config.js";
import { provisioningTypeSchema, type ProvisioningType } from "./provisioning-type.js";
import { requiredActivatedTypeSchema, type RequiredActivatedType } from "./required-activated-type.js";
import { typeTestsStatusSchema, type TypeTestsStatus } from "./type-tests-status.js";
import { typeVariantZxrhxoSchema, type TypeVariantZxrhxo } from "./type-variant-zxrhxo.js";
import { visibilitySchema, type Visibility } from "./visibility.js";

export type DescribeTypeOutput = {
  /** The Amazon Resource Name (ARN) of the extension. */
  arn?: string;
  /** The kind of extension. */
  type?: TypeVariantZxrhxo;
  /**
   * The name of the extension. If the extension is a public third-party type you have activated
   * with a type name alias, CloudFormation returns the type name alias. For more information, see
   * ActivateType.
   */
  typeName?: string;
  /**
   * The ID of the default version of the extension. The default version is used when the extension
   * version isn't specified. This applies only to private extensions you have registered in your
   * account. For public extensions, both those provided by Amazon Web Services and published by
   * third parties, CloudFormation returns null. For more information, see RegisterType. To set the
   * default version of an extension, use SetTypeDefaultVersion.
   */
  defaultVersionId?: string;
  /**
   * Whether the specified extension version is set as the default version. This applies only to
   * private extensions you have registered in your account, and extensions published by Amazon Web
   * Services. For public third-party extensions, whether they are activated in your account,
   * CloudFormation returns null.
   */
  isDefaultVersion?: boolean;
  /**
   * The contract test status of the registered extension version. To return the extension test
   * status of a specific extension version, you must specify VersionId. This applies only to
   * registered private extension versions. CloudFormation doesn't return this information for
   * public extensions, whether they are activated in your account. PASSED: The extension has passed
   * all its contract tests. An extension must have a test status of PASSED before it can be
   * published. For more information, see Publishing extensions to make them available for public
   * use in the CloudFormation Command Line Interface (CLI
   */
  typeTestsStatus?: TypeTestsStatus;
  /**
   * The description of the test status. To return the extension test status of a specific extension
   * version, you must specify VersionId. This applies only to registered private extension
   * versions. CloudFormation doesn't return this information for public extensions, whether they
   * are activated in your account.
   */
  typeTestsStatusDescription?: string;
  /** The description of the extension. */
  description?: string;
  /**
   * The schema that defines the extension. For more information, see Resource type schema in the
   * CloudFormation Command Line Interface (CLI) User Guide and the CloudFormation Hooks User Guide.
   */
  schema?: string;
  /**
   * For resource type extensions, the provisioning behavior of the resource type. CloudFormation
   * determines the provisioning type during registration, based on the types of handlers in the
   * schema handler package submitted. Valid values include: FULLY_MUTABLE: The resource type
   * includes an update handler to process updates to the type during stack update operations.
   * IMMUTABLE: The resource type doesn't include an update handler, so the type can't be updated
   * and must instead be replaced during stack update operations. NON_PROVISIONABLE: The resource
   * type doesn't include all the following handlers, a
   */
  provisioningType?: ProvisioningType;
  /**
   * The deprecation status of the extension version. Valid values include: LIVE: The extension is
   * activated or registered and can be used in CloudFormation operations, dependent on its
   * provisioning behavior and visibility scope. DEPRECATED: The extension has been deactivated or
   * deregistered and can no longer be used in CloudFormation operations. For public third-party
   * extensions, CloudFormation returns null.
   */
  deprecatedStatus?: DeprecatedStatusAwsCloudFormationTypeApi;
  loggingConfig?: LoggingConfig;
  /**
   * For extensions that are modules, the public third-party extensions that must be activated in
   * your account in order for the module itself to be activated.
   */
  requiredActivatedTypes?: RequiredActivatedType[];
  /**
   * The Amazon Resource Name (ARN) of the IAM execution role used to register the extension. This
   * applies only to private extensions you have registered in your account. For more information,
   * see RegisterType. If the registered extension calls any Amazon Web Services APIs, you must
   * create an IAM execution role that includes the necessary permissions to call those Amazon Web
   * Services APIs, and provision that execution role in your account. CloudFormation then assumes
   * that execution role to provide your extension with the appropriate credentials.
   */
  executionRoleArn?: string;
  /**
   * The scope at which the extension is visible and usable in CloudFormation operations. Valid
   * values include: PRIVATE: The extension is only visible and usable within the account in which
   * it is registered. CloudFormation marks any extensions you register as PRIVATE. PUBLIC: The
   * extension is publicly visible and usable within any Amazon Web Services account.
   */
  visibility?: Visibility;
  /** The URL of the source code for the extension. */
  sourceUrl?: string;
  /** The URL of a page providing detailed documentation for this extension. */
  documentationUrl?: string;
  /**
   * When the specified extension version was registered. This applies only to: Private extensions
   * you have registered in your account. For more information, see RegisterType. Public extensions
   * you have activated in your account with auto-update specified. For more information, see
   * ActivateType.
   */
  lastUpdated?: Date;
  /** When the specified private extension version was registered or activated in your account. */
  timeCreated?: Date;
  /**
   * A JSON string that represent the current configuration data for the extension in this account
   * and Region. To set the configuration data for an extension, use SetTypeConfiguration.
   */
  configurationSchema?: string;
  /**
   * The publisher ID of the extension publisher. This applies only to public third-party
   * extensions. For private registered extensions, and extensions provided by Amazon Web Services,
   * CloudFormation returns null.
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
   * For public extensions that have been activated for this account and Region, the Amazon Resource
   * Name (ARN) of the public extension.
   */
  originalTypeArn?: string;
  /**
   * The version number of a public third-party extension. This applies only if you specify a public
   * extension you have activated in your account, or specify a public extension without specifying
   * a version. For all other extensions, CloudFormation returns null.
   */
  publicVersionNumber?: string;
  /**
   * The latest version of a public extension that is available for use. This only applies if you
   * specify a public extension, and you don't specify a version. For all other requests,
   * CloudFormation returns null.
   */
  latestPublicVersion?: string;
  /**
   * Whether the extension is activated in the account and Region. This only applies to public
   * third-party extensions. For all other extensions, CloudFormation returns null.
   */
  isActivated?: boolean;
  /**
   * Whether CloudFormation automatically updates the extension in this account and Region when a
   * new minor version is published by the extension publisher. Major versions released by the
   * publisher must be manually updated. For more information, see Automatically use new versions of
   * extensions in the CloudFormation User Guide.
   */
  autoUpdate?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTypeOutputSchema: Schema<DescribeTypeOutput> = s.object<DescribeTypeOutput>(
  {
    arn: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeVariantZxrhxoSchema)),
    typeName: s.optional(s.string()),
    defaultVersionId: s.optional(s.string()),
    isDefaultVersion: s.optional(s.boolean()),
    typeTestsStatus: s.optional(s.lazy(() => typeTestsStatusSchema)),
    typeTestsStatusDescription: s.optional(s.string()),
    description: s.optional(s.string()),
    schema: s.optional(s.string()),
    provisioningType: s.optional(s.lazy(() => provisioningTypeSchema)),
    deprecatedStatus: s.optional(s.lazy(() => deprecatedStatusAwsCloudFormationTypeApiSchema)),
    loggingConfig: s.optional(s.lazy(() => loggingConfigSchema)),
    requiredActivatedTypes: s.optional(s.array(s.lazy(() => requiredActivatedTypeSchema))),
    executionRoleArn: s.optional(s.string()),
    visibility: s.optional(s.lazy(() => visibilitySchema)),
    sourceUrl: s.optional(s.string()),
    documentationUrl: s.optional(s.string()),
    lastUpdated: s.optional(s.dateTime()),
    timeCreated: s.optional(s.dateTime()),
    configurationSchema: s.optional(s.string()),
    publisherId: s.optional(s.string()),
    originalTypeName: s.optional(s.string()),
    originalTypeArn: s.optional(s.string()),
    publicVersionNumber: s.optional(s.string()),
    latestPublicVersion: s.optional(s.string()),
    isActivated: s.optional(s.boolean()),
    autoUpdate: s.optional(s.boolean()),
    _keysMap: {
      arn: "Arn",
      type: "Type",
      typeName: "TypeName",
      defaultVersionId: "DefaultVersionId",
      isDefaultVersion: "IsDefaultVersion",
      typeTestsStatus: "TypeTestsStatus",
      typeTestsStatusDescription: "TypeTestsStatusDescription",
      description: "Description",
      schema: "Schema",
      provisioningType: "ProvisioningType",
      deprecatedStatus: "DeprecatedStatus",
      loggingConfig: "LoggingConfig",
      requiredActivatedTypes: "RequiredActivatedTypes",
      executionRoleArn: "ExecutionRoleArn",
      visibility: "Visibility",
      sourceUrl: "SourceUrl",
      documentationUrl: "DocumentationUrl",
      lastUpdated: "LastUpdated",
      timeCreated: "TimeCreated",
      configurationSchema: "ConfigurationSchema",
      publisherId: "PublisherId",
      originalTypeName: "OriginalTypeName",
      originalTypeArn: "OriginalTypeArn",
      publicVersionNumber: "PublicVersionNumber",
      latestPublicVersion: "LatestPublicVersion",
      isActivated: "IsActivated",
      autoUpdate: "AutoUpdate",
    },
  },
  { additionalProperties: s.json() },
);
