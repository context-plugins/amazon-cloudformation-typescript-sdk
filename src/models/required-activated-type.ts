import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RequiredActivatedType = {
  /**
   * An alias assigned to the public extension, in this account and Region. If you specify an alias
   * for the extension, CloudFormation treats the alias as the extension type name within this
   * account and Region. You must use the alias to refer to the extension in your templates, API
   * calls, and CloudFormation console.
   */
  typeNameAlias?: string;
  /**
   * The type name of the public extension. If you specified a TypeNameAlias when enabling the
   * extension in this account and Region, CloudFormation treats that alias as the extension's type
   * name within the account and Region, not the type name of the public extension. For more
   * information, see Use aliases to refer to extensions in the CloudFormation User Guide.
   */
  originalTypeName?: string;
  /** The publisher ID of the extension publisher. */
  publisherId?: string;
  /** A list of the major versions of the extension type that the macro supports. */
  supportedMajorVersions?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const requiredActivatedTypeSchema: Schema<RequiredActivatedType> = s.object<RequiredActivatedType>(
  {
    typeNameAlias: s.optional(s.string()),
    originalTypeName: s.optional(s.string()),
    publisherId: s.optional(s.string()),
    supportedMajorVersions: s.optional(s.array(s.int())),
    _keysMap: {
      typeNameAlias: "TypeNameAlias",
      originalTypeName: "OriginalTypeName",
      publisherId: "PublisherId",
      supportedMajorVersions: "SupportedMajorVersions",
    },
  },
  { additionalProperties: s.json() },
);
