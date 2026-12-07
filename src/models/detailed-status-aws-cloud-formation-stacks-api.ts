import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The detailed status of the resource or stack. If CONFIGURATION_COMPLETE is present, the resource
 * or resource configuration phase has completed and the stabilization of the resources is in
 * progress. The StackSets CONFIGURATION_COMPLETE when all of the resources in the stack have
 * reached that event. For more information, see Understand CloudFormation stack creation events in
 * the CloudFormation User Guide.
 */
export const DetailedStatusAwsCloudFormationStacksApi = {
  ConfigurationComplete: "CONFIGURATION_COMPLETE",
  ValidationFailed: "VALIDATION_FAILED",
} as const;
export type DetailedStatusAwsCloudFormationStacksApi =
  | (typeof DetailedStatusAwsCloudFormationStacksApi)[keyof typeof DetailedStatusAwsCloudFormationStacksApi]
  | (string & {});

export const detailedStatusAwsCloudFormationStacksApiSchema: EnumSchema<DetailedStatusAwsCloudFormationStacksApi> =
  s.enumOf<DetailedStatusAwsCloudFormationStacksApi>(DetailedStatusAwsCloudFormationStacksApi);
