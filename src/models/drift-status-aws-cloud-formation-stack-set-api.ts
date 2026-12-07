import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Status of the StackSet's actual configuration compared to its expected template and parameter
 * configuration. DRIFTED: One or more of the stack instances belonging to the StackSet differs from
 * the expected template and parameter configuration. A stack instance is considered to have drifted
 * if one or more of the resources in the associated stack have drifted. NOT_CHECKED: CloudFormation
 * hasn't checked the StackSet for drift. IN_SYNC: All of the stack instances belonging to the
 * StackSet stack match the expected template and parameter configuration.
 */
export const DriftStatusAwsCloudFormationStackSetApi = {
  Drifted: "DRIFTED",
  InSync: "IN_SYNC",
  NotChecked: "NOT_CHECKED",
} as const;
export type DriftStatusAwsCloudFormationStackSetApi =
  | (typeof DriftStatusAwsCloudFormationStackSetApi)[keyof typeof DriftStatusAwsCloudFormationStackSetApi]
  | (string & {});

export const driftStatusAwsCloudFormationStackSetApiSchema: EnumSchema<DriftStatusAwsCloudFormationStackSetApi> =
  s.enumOf<DriftStatusAwsCloudFormationStackSetApi>(DriftStatusAwsCloudFormationStackSetApi);
