import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the StackSet. */
export const StatusAwsCloudFormationStackSetApi = {
  Active: "ACTIVE",
  Deleted: "DELETED",
} as const;
export type StatusAwsCloudFormationStackSetApi =
  | (typeof StatusAwsCloudFormationStackSetApi)[keyof typeof StatusAwsCloudFormationStackSetApi]
  | (string & {});

export const statusAwsCloudFormationStackSetApiSchema: EnumSchema<StatusAwsCloudFormationStackSetApi> =
  s.enumOf<StatusAwsCloudFormationStackSetApi>(StatusAwsCloudFormationStackSetApi);
