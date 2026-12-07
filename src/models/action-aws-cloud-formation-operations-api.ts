import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action that invoked the Hook. */
export const ActionAwsCloudFormationOperationsApi = {
  Create: "CREATE",
  Update: "UPDATE",
  Delete: "DELETE",
  Import: "IMPORT",
} as const;
export type ActionAwsCloudFormationOperationsApi =
  | (typeof ActionAwsCloudFormationOperationsApi)[keyof typeof ActionAwsCloudFormationOperationsApi]
  | (string & {});

export const actionAwsCloudFormationOperationsApiSchema: EnumSchema<ActionAwsCloudFormationOperationsApi> =
  s.enumOf<ActionAwsCloudFormationOperationsApi>(ActionAwsCloudFormationOperationsApi);
