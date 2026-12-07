import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TypeConfigurationDetails = {
  /** The ARN for the configuration data, in this account and Region. */
  arn?: string;
  /**
   * The alias specified for this configuration, if one was specified when the configuration was
   * set.
   */
  alias?: string;
  /**
   * A JSON string specifying the configuration data for the extension, in this account and Region.
   * If a configuration hasn't been set for a specified extension, CloudFormation returns {}.
   */
  configuration?: string;
  /**
   * When the configuration data was last updated for this extension. If a configuration hasn't been
   * set for a specified extension, CloudFormation returns null.
   */
  lastUpdated?: Date;
  /**
   * The ARN for the extension, in this account and Region. For public extensions, this will be the
   * ARN assigned when you call the ActivateType API operation in this account and Region. For
   * private extensions, this will be the ARN assigned when you call the RegisterType API operation
   * in this account and Region.
   */
  typeArn?: string;
  /** The name of the extension. */
  typeName?: string;
  /** Whether this configuration data is the default configuration for the extension. */
  isDefaultConfiguration?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const typeConfigurationDetailsSchema: Schema<TypeConfigurationDetails> =
  s.object<TypeConfigurationDetails>(
    {
      arn: s.optional(s.string()),
      alias: s.optional(s.string()),
      configuration: s.optional(s.string()),
      lastUpdated: s.optional(s.dateTime()),
      typeArn: s.optional(s.string()),
      typeName: s.optional(s.string()),
      isDefaultConfiguration: s.optional(s.boolean()),
      _keysMap: {
        arn: "Arn",
        alias: "Alias",
        configuration: "Configuration",
        lastUpdated: "LastUpdated",
        typeArn: "TypeArn",
        typeName: "TypeName",
        isDefaultConfiguration: "IsDefaultConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
