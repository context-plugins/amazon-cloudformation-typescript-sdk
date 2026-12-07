import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WarningProperty = {
  /**
   * The path of the property. For example, if this is for the S3Bucket member of the Code property,
   * the property path would be Code/S3Bucket.
   */
  propertyPath?: string;
  /** If true, the specified property is required. */
  required?: boolean;
  /** The description of the property from the resource provider schema. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const warningPropertySchema: Schema<WarningProperty> = s.object<WarningProperty>(
  {
    propertyPath: s.optional(s.string()),
    required: s.optional(s.boolean()),
    description: s.optional(s.string()),
    _keysMap: {
      propertyPath: "PropertyPath",
      required: "Required",
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
