import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * By default, SELF is specified. Use SELF for StackSets with self-managed permissions. If you are
 * signed in to the management account, specify SELF. For service managed StackSets, specify
 * DELEGATED_ADMIN.
 */
export const CallAsAwsCloudFormationStacksApi = {
  Self: "SELF",
  DelegatedAdmin: "DELEGATED_ADMIN",
} as const;
export type CallAsAwsCloudFormationStacksApi =
  | (typeof CallAsAwsCloudFormationStacksApi)[keyof typeof CallAsAwsCloudFormationStacksApi]
  | (string & {});

export const callAsAwsCloudFormationStacksApiSchema: EnumSchema<CallAsAwsCloudFormationStacksApi> =
  s.enumOf<CallAsAwsCloudFormationStacksApi>(CallAsAwsCloudFormationStacksApi);
