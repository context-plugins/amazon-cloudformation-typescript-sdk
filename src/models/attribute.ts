import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates which resource attribute is triggering this update, such as a change in the resource
 * attribute's Metadata, Properties, or Tags.
 */
export const Attribute = {
  Properties: "Properties",
  Metadata: "Metadata",
  CreationPolicy: "CreationPolicy",
  UpdatePolicy: "UpdatePolicy",
  DeletionPolicy: "DeletionPolicy",
  UpdateReplacePolicy: "UpdateReplacePolicy",
  Tags: "Tags",
} as const;
export type Attribute = (typeof Attribute)[keyof typeof Attribute] | (string & {});

export const attributeSchema: EnumSchema<Attribute> = s.enumOf<Attribute>(Attribute);
