import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeTypeConfigurationIdentifierSchema,
  type TypeTypeConfigurationIdentifier,
} from "./type-type-configuration-identifier.js";

export type TypeConfigurationIdentifier = {
  /**
   * The ARN for the extension, in this account and Region. For public extensions, this will be the
   * ARN assigned when you call the ActivateType API operation in this account and Region. For
   * private extensions, this will be the ARN assigned when you call the RegisterType API operation
   * in this account and Region.
   */
  typeArn?: string;
  /**
   * The alias specified for this configuration, if one was specified when the configuration was
   * set.
   */
  typeConfigurationAlias?: string;
  /** The ARN for the configuration, in this account and Region. */
  typeConfigurationArn?: string;
  /** The type of extension. */
  type?: TypeTypeConfigurationIdentifier;
  /** The name of the extension type to which this configuration applies. */
  typeName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const typeConfigurationIdentifierSchema: Schema<TypeConfigurationIdentifier> =
  s.object<TypeConfigurationIdentifier>(
    {
      typeArn: s.optional(s.string()),
      typeConfigurationAlias: s.optional(s.string()),
      typeConfigurationArn: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeTypeConfigurationIdentifierSchema)),
      typeName: s.optional(s.string()),
      _keysMap: {
        typeArn: "TypeArn",
        typeConfigurationAlias: "TypeConfigurationAlias",
        typeConfigurationArn: "TypeConfigurationArn",
        type: "Type",
        typeName: "TypeName",
      },
    },
    { additionalProperties: s.json() },
  );
