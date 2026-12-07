import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The deprecation status of the extension version. Valid values include: LIVE: The extension is
 * activated or registered and can be used in CloudFormation operations, dependent on its
 * provisioning behavior and visibility scope. DEPRECATED: The extension has been deactivated or
 * deregistered and can no longer be used in CloudFormation operations. For public third-party
 * extensions, CloudFormation returns null.
 */
export const DeprecatedStatusAwsCloudFormationTypeApi = {
  Live: "LIVE",
  Deprecated: "DEPRECATED",
} as const;
export type DeprecatedStatusAwsCloudFormationTypeApi =
  | (typeof DeprecatedStatusAwsCloudFormationTypeApi)[keyof typeof DeprecatedStatusAwsCloudFormationTypeApi]
  | (string & {});

export const deprecatedStatusAwsCloudFormationTypeApiSchema: EnumSchema<DeprecatedStatusAwsCloudFormationTypeApi> =
  s.enumOf<DeprecatedStatusAwsCloudFormationTypeApi>(DeprecatedStatusAwsCloudFormationTypeApi);
