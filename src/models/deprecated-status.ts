import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The deprecation status of the extension versions that you want to get summary information about.
 * Valid values include: LIVE: The extension version is registered and can be used in CloudFormation
 * operations, dependent on its provisioning behavior and visibility scope. DEPRECATED: The
 * extension version has been deregistered and can no longer be used in CloudFormation operations.
 * The default is LIVE.
 */
export const DeprecatedStatus = {
  Live: "LIVE",
  Deprecated: "DEPRECATED",
} as const;
export type DeprecatedStatus = (typeof DeprecatedStatus)[keyof typeof DeprecatedStatus] | (string & {});

export const deprecatedStatusSchema: EnumSchema<DeprecatedStatus> =
  s.enumOf<DeprecatedStatus>(DeprecatedStatus);
