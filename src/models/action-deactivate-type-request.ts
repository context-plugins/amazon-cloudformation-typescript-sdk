import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeVariantMvapjpSchema, type TypeVariantMvapjp } from "./type-variant-mvapjp.js";

export type ActionDeactivateTypeRequest = {
  /** @default "DeactivateType" */
  action?: "DeactivateType";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The type name of the extension in this account and Region. If you specified a type name alias
   * when enabling the extension, use the type name alias. Conditional: You must specify either Arn,
   * or TypeName and Type.
   */
  typeName?: string;
  /** The extension type. Conditional: You must specify either Arn, or TypeName and Type. */
  type?: TypeVariantMvapjp;
  /**
   * The Amazon Resource Name (ARN) for the extension in this account and Region. Conditional: You
   * must specify either Arn, or TypeName and Type.
   */
  arn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeactivateTypeRequestSchema: Schema<ActionDeactivateTypeRequest> =
  s.object<ActionDeactivateTypeRequest>(
    {
      action: s.defaulted(s.literal("DeactivateType"), "DeactivateType"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      typeName: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeVariantMvapjpSchema)),
      arn: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        typeName: "TypeName",
        type: "Type",
        arn: "Arn",
      },
    },
    { additionalProperties: s.json() },
  );
