import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The extension type. Conditional: You must specify PublicTypeArn, or TypeName, Type, and
 * PublisherId.
 */
export const TypeAwsCloudFormationOperationsApi = {
  Resource: "RESOURCE",
  Module: "MODULE",
  Hook: "HOOK",
} as const;
export type TypeAwsCloudFormationOperationsApi =
  | (typeof TypeAwsCloudFormationOperationsApi)[keyof typeof TypeAwsCloudFormationOperationsApi]
  | (string & {});

export const typeAwsCloudFormationOperationsApiSchema: EnumSchema<TypeAwsCloudFormationOperationsApi> =
  s.enumOf<TypeAwsCloudFormationOperationsApi>(TypeAwsCloudFormationOperationsApi);
