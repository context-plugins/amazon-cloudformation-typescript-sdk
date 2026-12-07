import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether you are acting as an account administrator in the organization's management
 * account or as a delegated administrator in a member account. By default, SELF is specified. Use
 * SELF for StackSets with self-managed permissions. To create a StackSet with service-managed
 * permissions while signed in to the management account, specify SELF. To create a StackSet with
 * service-managed permissions while signed in to a delegated administrator account, specify
 * DELEGATED_ADMIN. Your Amazon Web Services account must be registered as a delegated admin in the
 * management account. For more informa
 */
export const CallAsAwsCloudFormationStackSetApi = {
  Self: "SELF",
  DelegatedAdmin: "DELEGATED_ADMIN",
} as const;
export type CallAsAwsCloudFormationStackSetApi =
  | (typeof CallAsAwsCloudFormationStackSetApi)[keyof typeof CallAsAwsCloudFormationStackSetApi]
  | (string & {});

export const callAsAwsCloudFormationStackSetApiSchema: EnumSchema<CallAsAwsCloudFormationStackSetApi> =
  s.enumOf<CallAsAwsCloudFormationStackSetApi>(CallAsAwsCloudFormationStackSetApi);
