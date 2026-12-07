import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * If the Attribute value is Properties, indicates whether a change to this property causes the
 * resource to be recreated. The value can be Never, Always, or Conditionally. To determine the
 * conditions for a Conditionally recreation, see the update behavior for that property in the
 * Amazon Web Services resource and property types reference in the CloudFormation User Guide.
 */
export const RequiresRecreation = {
  Never: "Never",
  Conditionally: "Conditionally",
  Always: "Always",
} as const;
export type RequiresRecreation = (typeof RequiresRecreation)[keyof typeof RequiresRecreation] | (string & {});

export const requiresRecreationSchema: EnumSchema<RequiresRecreation> =
  s.enumOf<RequiresRecreation>(RequiresRecreation);
