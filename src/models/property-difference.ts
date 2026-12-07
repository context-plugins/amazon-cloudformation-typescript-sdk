import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { differenceTypeSchema, type DifferenceType } from "./difference-type.js";

export type PropertyDifference = {
  /** The fully-qualified path to the resource property. */
  propertyPath: string;
  /**
   * The expected property value of the resource property, as defined in the stack template and any
   * values specified as template parameters.
   */
  expectedValue: string;
  /** The actual property value of the resource property. */
  actualValue: string;
  /**
   * The type of property difference. ADD: A value has been added to a resource property that's an
   * array or list data type. REMOVE: The property has been removed from the current resource
   * configuration. NOT_EQUAL: The current property value differs from its expected value (as
   * defined in the stack template and any values specified as template parameters).
   */
  differenceType: DifferenceType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const propertyDifferenceSchema: Schema<PropertyDifference> = s.object<PropertyDifference>(
  {
    propertyPath: s.string(),
    expectedValue: s.string(),
    actualValue: s.string(),
    differenceType: differenceTypeSchema,
    _keysMap: {
      propertyPath: "PropertyPath",
      expectedValue: "ExpectedValue",
      actualValue: "ActualValue",
      differenceType: "DifferenceType",
    },
  },
  { additionalProperties: s.json() },
);
