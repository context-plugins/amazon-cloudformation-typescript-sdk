import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the stack instance, in terms of its synchronization with its associated stack set.
 * INOPERABLE: A DeleteStackInstances operation has failed and left the stack in an unstable state.
 * Stacks in this state are excluded from further UpdateStackSet operations. You might need to
 * perform a DeleteStackInstances operation, with RetainStacks set to true, to delete the stack
 * instance, and then delete the stack manually. INOPERABLE can be returned here when the cause is a
 * failed import. If it's due to a failed import, the operation can be retried once the failures are
 * fixed. To see if this is
 */
export const StatusAwsCloudFormationStackInstanceApi = {
  Current: "CURRENT",
  Outdated: "OUTDATED",
  Inoperable: "INOPERABLE",
} as const;
export type StatusAwsCloudFormationStackInstanceApi =
  | (typeof StatusAwsCloudFormationStackInstanceApi)[keyof typeof StatusAwsCloudFormationStackInstanceApi]
  | (string & {});

export const statusAwsCloudFormationStackInstanceApiSchema: EnumSchema<StatusAwsCloudFormationStackInstanceApi> =
  s.enumOf<StatusAwsCloudFormationStackInstanceApi>(StatusAwsCloudFormationStackInstanceApi);
