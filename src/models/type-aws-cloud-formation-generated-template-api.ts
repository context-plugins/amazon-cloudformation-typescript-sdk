import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of this warning. For more information, see Resolve write-only properties in the
 * CloudFormation User Guide. MUTUALLY_EXCLUSIVE_PROPERTIES - The resource requires
 * mutually-exclusive write-only properties. The IaC generator selects one set of mutually exclusive
 * properties and converts the included properties into parameters. The parameter names have a
 * suffix OneOf and the parameter descriptions indicate that the corresponding property can be
 * replaced with other exclusive properties. UNSUPPORTED_PROPERTIES - Unsupported properties are
 * present in the resource. One example of unsupported pr
 */
export const TypeAwsCloudFormationGeneratedTemplateApi = {
  MutuallyExclusiveProperties: "MUTUALLY_EXCLUSIVE_PROPERTIES",
  UnsupportedProperties: "UNSUPPORTED_PROPERTIES",
  MutuallyExclusiveTypes: "MUTUALLY_EXCLUSIVE_TYPES",
  ExcludedProperties: "EXCLUDED_PROPERTIES",
  ExcludedResources: "EXCLUDED_RESOURCES",
} as const;
export type TypeAwsCloudFormationGeneratedTemplateApi =
  | (typeof TypeAwsCloudFormationGeneratedTemplateApi)[keyof typeof TypeAwsCloudFormationGeneratedTemplateApi]
  | (string & {});

export const typeAwsCloudFormationGeneratedTemplateApiSchema: EnumSchema<TypeAwsCloudFormationGeneratedTemplateApi> =
  s.enumOf<TypeAwsCloudFormationGeneratedTemplateApi>(TypeAwsCloudFormationGeneratedTemplateApi);
