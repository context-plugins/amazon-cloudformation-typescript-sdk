import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The deprecation status of the extension that you want to get summary information about. Valid
 * values include: LIVE: The extension is registered for use in CloudFormation operations.
 * DEPRECATED: The extension has been deregistered and can no longer be used in CloudFormation
 * operations.
 */
export const DeprecatedStatusVariantIsolua = {
  Live: "LIVE",
  Deprecated: "DEPRECATED",
} as const;
export type DeprecatedStatusVariantIsolua =
  | (typeof DeprecatedStatusVariantIsolua)[keyof typeof DeprecatedStatusVariantIsolua]
  | (string & {});

export const deprecatedStatusVariantIsoluaSchema: EnumSchema<DeprecatedStatusVariantIsolua> =
  s.enumOf<DeprecatedStatusVariantIsolua>(DeprecatedStatusVariantIsolua);
