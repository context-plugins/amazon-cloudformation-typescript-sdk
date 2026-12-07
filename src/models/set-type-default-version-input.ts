import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeVariantHqnqrwSchema, type TypeVariantHqnqrw } from "./type-variant-hqnqrw.js";

export type SetTypeDefaultVersionInput = {
  /**
   * The Amazon Resource Name (ARN) of the extension for which you want version summary information.
   * Conditional: You must specify either TypeName and Type, or Arn.
   */
  arn?: string;
  /** The kind of extension. Conditional: You must specify either TypeName and Type, or Arn. */
  type?: TypeVariantHqnqrw;
  /** The name of the extension. Conditional: You must specify either TypeName and Type, or Arn. */
  typeName?: string;
  /**
   * The ID of a specific version of the extension. The version ID is the value at the end of the
   * Amazon Resource Name (ARN) assigned to the extension version when it is registered.
   */
  versionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setTypeDefaultVersionInputSchema: Schema<SetTypeDefaultVersionInput> =
  s.object<SetTypeDefaultVersionInput>(
    {
      arn: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeVariantHqnqrwSchema)),
      typeName: s.optional(s.string()),
      versionId: s.optional(s.string()),
      _keysMap: {
        arn: "Arn",
        type: "Type",
        typeName: "TypeName",
        versionId: "VersionId",
      },
    },
    { additionalProperties: s.json() },
  );
