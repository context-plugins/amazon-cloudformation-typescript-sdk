import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of filter to apply. */
export const NameAwsCloudFormationStackInstanceApi = {
  DetailedStatus: "DETAILED_STATUS",
  LastOperationId: "LAST_OPERATION_ID",
  DriftStatus: "DRIFT_STATUS",
} as const;
export type NameAwsCloudFormationStackInstanceApi =
  | (typeof NameAwsCloudFormationStackInstanceApi)[keyof typeof NameAwsCloudFormationStackInstanceApi]
  | (string & {});

export const nameAwsCloudFormationStackInstanceApiSchema: EnumSchema<NameAwsCloudFormationStackInstanceApi> =
  s.enumOf<NameAwsCloudFormationStackInstanceApi>(NameAwsCloudFormationStackInstanceApi);
