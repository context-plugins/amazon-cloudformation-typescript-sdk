import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loggingConfigSchema, type LoggingConfig } from "./logging-config.js";
import {
  typeAwsCloudFormationOperationsApiSchema,
  type TypeAwsCloudFormationOperationsApi,
} from "./type-aws-cloud-formation-operations-api.js";
import { versionBumpSchema, type VersionBump } from "./version-bump.js";

export type ActionActivateTypeRequest = {
  /** @default "ActivateType" */
  action?: "ActivateType";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The extension type. Conditional: You must specify PublicTypeArn, or TypeName, Type, and
   * PublisherId.
   */
  type?: TypeAwsCloudFormationOperationsApi;
  /**
   * The Amazon Resource Name (ARN) of the public extension. Conditional: You must specify
   * PublicTypeArn, or TypeName, Type, and PublisherId.
   */
  publicTypeArn?: string;
  /**
   * The ID of the extension publisher. Conditional: You must specify PublicTypeArn, or TypeName,
   * Type, and PublisherId.
   */
  publisherId?: string;
  /**
   * The name of the extension. Conditional: You must specify PublicTypeArn, or TypeName, Type, and
   * PublisherId.
   */
  typeName?: string;
  /**
   * An alias to assign to the public extension in this account and Region. If you specify an alias
   * for the extension, CloudFormation treats the alias as the extension type name within this
   * account and Region. You must use the alias to refer to the extension in your templates, API
   * calls, and CloudFormation console. An extension alias must be unique within a given account and
   * Region. You can activate the same public resource multiple times in the same account and
   * Region, using different type name aliases.
   */
  typeNameAlias?: string;
  /**
   * Whether to automatically update the extension in this account and Region when a new minor
   * version is published by the extension publisher. Major versions released by the publisher must
   * be manually updated. The default is true.
   */
  autoUpdate?: boolean;
  loggingConfig?: LoggingConfig;
  /** The name of the IAM execution role to use to activate the extension. */
  executionRoleArn?: string;
  /**
   * Manually updates a previously-activated type to a new major or minor version, if available. You
   * can also use this parameter to update the value of AutoUpdate. MAJOR: CloudFormation updates
   * the extension to the newest major version, if one is available. MINOR: CloudFormation updates
   * the extension to the newest minor version, if one is available.
   */
  versionBump?: VersionBump;
  /**
   * The major version of this extension you want to activate, if multiple major versions are
   * available. The default is the latest major version. CloudFormation uses the latest available
   * minor version of the major version selected. You can specify MajorVersion or VersionBump, but
   * not both.
   */
  majorVersion?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionActivateTypeRequestSchema: Schema<ActionActivateTypeRequest> =
  s.object<ActionActivateTypeRequest>(
    {
      action: s.defaulted(s.literal("ActivateType"), "ActivateType"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      type: s.optional(s.lazy(() => typeAwsCloudFormationOperationsApiSchema)),
      publicTypeArn: s.optional(s.string()),
      publisherId: s.optional(s.string()),
      typeName: s.optional(s.string()),
      typeNameAlias: s.optional(s.string()),
      autoUpdate: s.optional(s.boolean()),
      loggingConfig: s.optional(s.lazy(() => loggingConfigSchema)),
      executionRoleArn: s.optional(s.string()),
      versionBump: s.optional(s.lazy(() => versionBumpSchema)),
      majorVersion: s.optional(s.int()),
      _keysMap: {
        action: "Action",
        version: "Version",
        type: "Type",
        publicTypeArn: "PublicTypeArn",
        publisherId: "PublisherId",
        typeName: "TypeName",
        typeNameAlias: "TypeNameAlias",
        autoUpdate: "AutoUpdate",
        loggingConfig: "LoggingConfig",
        executionRoleArn: "ExecutionRoleArn",
        versionBump: "VersionBump",
        majorVersion: "MajorVersion",
      },
    },
    { additionalProperties: s.json() },
  );
