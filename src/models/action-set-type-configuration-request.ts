import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeVariantCcdvnpSchema, type TypeVariantCcdvnp } from "./type-variant-ccdvnp.js";

export type ActionSetTypeConfigurationRequest = {
  /** @default "SetTypeConfiguration" */
  action?: "SetTypeConfiguration";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The Amazon Resource Name (ARN) for the extension in this account and Region. For public
   * extensions, this will be the ARN assigned when you call the ActivateType API operation in this
   * account and Region. For private extensions, this will be the ARN assigned when you call the
   * RegisterType API operation in this account and Region. Do not include the extension versions
   * suffix at the end of the ARN. You can set the configuration for an extension, but not for a
   * specific extension version.
   */
  typeArn?: string;
  /**
   * The configuration data for the extension in this account and Region. The configuration data
   * must be formatted as JSON and validate against the extension's schema returned in the Schema
   * response element of DescribeType.
   */
  configuration: string;
  /**
   * An alias by which to refer to this extension configuration data. Conditional: Specifying a
   * configuration alias is required when setting a configuration for a resource type extension.
   */
  configurationAlias?: string;
  /**
   * The name of the extension. Conditional: You must specify ConfigurationArn, or Type and
   * TypeName.
   */
  typeName?: string;
  /**
   * The type of extension. Conditional: You must specify ConfigurationArn, or Type and TypeName.
   */
  type?: TypeVariantCcdvnp;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSetTypeConfigurationRequestSchema: Schema<ActionSetTypeConfigurationRequest> =
  s.object<ActionSetTypeConfigurationRequest>(
    {
      action: s.defaulted(s.literal("SetTypeConfiguration"), "SetTypeConfiguration"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      typeArn: s.optional(s.string()),
      configuration: s.string(),
      configurationAlias: s.optional(s.string()),
      typeName: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeVariantCcdvnpSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        typeArn: "TypeArn",
        configuration: "Configuration",
        configurationAlias: "ConfigurationAlias",
        typeName: "TypeName",
        type: "Type",
      },
    },
    { additionalProperties: s.json() },
  );
