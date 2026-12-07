import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeVariantTmbqalSchema, type TypeVariantTmbqal } from "./type-variant-tmbqal.js";

export type PublishTypeInput = {
  /** The type of the extension. Conditional: You must specify Arn, or TypeName and Type. */
  type?: TypeVariantTmbqal;
  /**
   * The Amazon Resource Name (ARN) of the extension. Conditional: You must specify Arn, or TypeName
   * and Type.
   */
  arn?: string;
  /** The name of the extension. Conditional: You must specify Arn, or TypeName and Type. */
  typeName?: string;
  /**
   * The version number to assign to this version of the extension. Use the following format, and
   * adhere to semantic versioning when assigning a version number to your extension:
   * MAJOR.MINOR.PATCH For more information, see Semantic Versioning 2.0.0. If you don't specify a
   * version number, CloudFormation increments the version number by one minor version release. You
   * cannot specify a version number the first time you publish a type. CloudFormation automatically
   * sets the first version number to be 1.0.0.
   */
  publicVersionNumber?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publishTypeInputSchema: Schema<PublishTypeInput> = s.object<PublishTypeInput>(
  {
    type: s.optional(s.lazy(() => typeVariantTmbqalSchema)),
    arn: s.optional(s.string()),
    typeName: s.optional(s.string()),
    publicVersionNumber: s.optional(s.string()),
    _keysMap: {
      type: "Type",
      arn: "Arn",
      typeName: "TypeName",
      publicVersionNumber: "PublicVersionNumber",
    },
  },
  { additionalProperties: s.json() },
);
