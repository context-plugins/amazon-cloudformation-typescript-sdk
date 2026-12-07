import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Status of the stack's actual configuration compared to its expected configuration. DRIFTED: The
 * stack differs from its expected template configuration. A stack is considered to have drifted if
 * one or more of its resources have drifted. NOT_CHECKED: CloudFormation hasn't checked if the
 * stack differs from its expected template configuration. IN_SYNC: The stack's actual configuration
 * matches its expected template configuration. UNKNOWN: CloudFormation could not run drift
 * detection for a resource in the stack. See the DetectionStatusReason for details.
 */
export const StackDriftStatusAwsCloudFormationOperationsApi = {
  Drifted: "DRIFTED",
  InSync: "IN_SYNC",
  Unknown: "UNKNOWN",
  NotChecked: "NOT_CHECKED",
} as const;
export type StackDriftStatusAwsCloudFormationOperationsApi =
  | (typeof StackDriftStatusAwsCloudFormationOperationsApi)[keyof typeof StackDriftStatusAwsCloudFormationOperationsApi]
  | (string & {});

export const stackDriftStatusAwsCloudFormationOperationsApiSchema: EnumSchema<StackDriftStatusAwsCloudFormationOperationsApi> =
  s.enumOf<StackDriftStatusAwsCloudFormationOperationsApi>(StackDriftStatusAwsCloudFormationOperationsApi);
