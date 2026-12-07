import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of StackSet operation: CREATE, UPDATE, or DELETE. Create and delete operations affect
 * only the specified stack instances that are associated with the specified StackSet. Update
 * operations affect both the StackSet itself, in addition to all associated stack instances.
 */
export const ActionAwsCloudFormationStackSetOperationApi = {
  Create: "CREATE",
  Update: "UPDATE",
  Delete: "DELETE",
  DetectDrift: "DETECT_DRIFT",
} as const;
export type ActionAwsCloudFormationStackSetOperationApi =
  | (typeof ActionAwsCloudFormationStackSetOperationApi)[keyof typeof ActionAwsCloudFormationStackSetOperationApi]
  | (string & {});

export const actionAwsCloudFormationStackSetOperationApiSchema: EnumSchema<ActionAwsCloudFormationStackSetOperationApi> =
  s.enumOf<ActionAwsCloudFormationStackSetOperationApi>(ActionAwsCloudFormationStackSetOperationApi);
