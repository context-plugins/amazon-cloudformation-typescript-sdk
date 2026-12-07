import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeVariantHqnqrwSchema, type TypeVariantHqnqrw } from "./type-variant-hqnqrw.js";

export type ActionDescribeTypeRequest = {
  /** @default "DescribeType" */
  action?: "DescribeType";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The kind of extension. Conditional: You must specify either TypeName and Type, or Arn. */
  type?: TypeVariantHqnqrw;
  /** The name of the extension. Conditional: You must specify either TypeName and Type, or Arn. */
  typeName?: string;
  /**
   * The Amazon Resource Name (ARN) of the extension. Conditional: You must specify either TypeName
   * and Type, or Arn.
   */
  arn?: string;
  /**
   * The ID of a specific version of the extension. The version ID is the value at the end of the
   * Amazon Resource Name (ARN) assigned to the extension version when it is registered. If you
   * specify a VersionId, DescribeType returns information about that specific extension version.
   * Otherwise, it returns information about the default extension version.
   */
  versionId?: string;
  /**
   * The publisher ID of the extension publisher. Extensions provided by Amazon Web Services are not
   * assigned a publisher ID.
   */
  publisherId?: string;
  /** The version number of a public third-party extension. */
  publicVersionNumber?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeTypeRequestSchema: Schema<ActionDescribeTypeRequest> =
  s.object<ActionDescribeTypeRequest>(
    {
      action: s.defaulted(s.literal("DescribeType"), "DescribeType"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      type: s.optional(s.lazy(() => typeVariantHqnqrwSchema)),
      typeName: s.optional(s.string()),
      arn: s.optional(s.string()),
      versionId: s.optional(s.string()),
      publisherId: s.optional(s.string()),
      publicVersionNumber: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        type: "Type",
        typeName: "TypeName",
        arn: "Arn",
        versionId: "VersionId",
        publisherId: "PublisherId",
        publicVersionNumber: "PublicVersionNumber",
      },
    },
    { additionalProperties: s.json() },
  );
