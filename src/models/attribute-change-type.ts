import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of change to be made to the property if the change is executed. Add The item will be
 * added. Remove The item will be removed. Modify The item will be modified. SyncWithActual The
 * drift status of this item will be reset but the item will not be modified.
 */
export const AttributeChangeType = {
  Add: "Add",
  Remove: "Remove",
  Modify: "Modify",
  SyncWithActual: "SyncWithActual",
} as const;
export type AttributeChangeType =
  | (typeof AttributeChangeType)[keyof typeof AttributeChangeType]
  | (string & {});

export const attributeChangeTypeSchema: EnumSchema<AttributeChangeType> =
  s.enumOf<AttributeChangeType>(AttributeChangeType);
