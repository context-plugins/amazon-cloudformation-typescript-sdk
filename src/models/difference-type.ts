import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of property difference. ADD: A value has been added to a resource property that's an
 * array or list data type. REMOVE: The property has been removed from the current resource
 * configuration. NOT_EQUAL: The current property value differs from its expected value (as defined
 * in the stack template and any values specified as template parameters).
 */
export const DifferenceType = {
  Add: "ADD",
  Remove: "REMOVE",
  NotEqual: "NOT_EQUAL",
} as const;
export type DifferenceType = (typeof DifferenceType)[keyof typeof DifferenceType] | (string & {});

export const differenceTypeSchema: EnumSchema<DifferenceType> = s.enumOf<DifferenceType>(DifferenceType);
