import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeTypeVersionSummarySchema, type TypeTypeVersionSummary } from "./type-type-version-summary.js";

export type TypeVersionSummary = {
  /** The kind of extension. */
  type?: TypeTypeVersionSummary;
  /** The name of the extension. */
  typeName?: string;
  /**
   * The ID of a specific version of the extension. The version ID is the value at the end of the
   * ARN assigned to the extension version when it's registered.
   */
  versionId?: string;
  /**
   * Whether the specified extension version is set as the default version. This applies only to
   * private extensions you have registered in your account, and extensions published by Amazon. For
   * public third-party extensions, CloudFormation returns null.
   */
  isDefaultVersion?: boolean;
  /** The ARN of the extension version. */
  arn?: string;
  /** When the version was registered. */
  timeCreated?: Date;
  /** The description of the extension version. */
  description?: string;
  /**
   * For public extensions that have been activated for this account and Region, the version of the
   * public extension to be used for CloudFormation operations in this account and Region. For any
   * extensions other than activated third-party extensions, CloudFormation returns null. How you
   * specified AutoUpdate when enabling the extension affects whether CloudFormation automatically
   * updates the extension in this account and Region when a new version is released. For more
   * information, see Automatically use new versions of extensions in the CloudFormation User Guide.
   */
  publicVersionNumber?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const typeVersionSummarySchema: Schema<TypeVersionSummary> = s.object<TypeVersionSummary>(
  {
    type: s.optional(s.lazy(() => typeTypeVersionSummarySchema)),
    typeName: s.optional(s.string()),
    versionId: s.optional(s.string()),
    isDefaultVersion: s.optional(s.boolean()),
    arn: s.optional(s.string()),
    timeCreated: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    publicVersionNumber: s.optional(s.string()),
    _keysMap: {
      type: "Type",
      typeName: "TypeName",
      versionId: "VersionId",
      isDefaultVersion: "IsDefaultVersion",
      arn: "Arn",
      timeCreated: "TimeCreated",
      description: "Description",
      publicVersionNumber: "PublicVersionNumber",
    },
  },
  { additionalProperties: s.json() },
);
