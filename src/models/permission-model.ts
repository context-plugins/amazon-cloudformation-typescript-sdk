import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Describes how the IAM roles required for StackSet operations are created. By default,
 * SELF-MANAGED is specified. With self-managed permissions, you must create the administrator and
 * execution roles required to deploy to target accounts. For more information, see Grant
 * self-managed permissions. With service-managed permissions, StackSets automatically creates the
 * IAM roles required to deploy to accounts managed by Organizations. For more information, see
 * Activate trusted access for StackSets with Organizations.
 */
export const PermissionModel = {
  ServiceManaged: "SERVICE_MANAGED",
  SelfManaged: "SELF_MANAGED",
} as const;
export type PermissionModel = (typeof PermissionModel)[keyof typeof PermissionModel] | (string & {});

export const permissionModelSchema: EnumSchema<PermissionModel> = s.enumOf<PermissionModel>(PermissionModel);
