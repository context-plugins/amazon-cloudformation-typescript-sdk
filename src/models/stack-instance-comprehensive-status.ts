import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detailedStatusAwsCloudFormationStackInstanceApiSchema,
  type DetailedStatusAwsCloudFormationStackInstanceApi,
} from "./detailed-status-aws-cloud-formation-stack-instance-api.js";

export type StackInstanceComprehensiveStatus = {
  /**
   * CANCELLED: The operation in the specified account and Region has been canceled. This is either
   * because a user has stopped the StackSet operation, or because the failure tolerance of the
   * StackSet operation has been exceeded. FAILED: The operation in the specified account and Region
   * failed. If the StackSet operation fails in enough accounts within a Region, the failure
   * tolerance for the StackSet operation as a whole might be exceeded. FAILED_IMPORT: The import of
   * the stack instance in the specified account and Region failed and left the stack in an unstable
   * state. Once the issues causing the fai
   */
  detailedStatus?: DetailedStatusAwsCloudFormationStackInstanceApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stackInstanceComprehensiveStatusSchema: Schema<StackInstanceComprehensiveStatus> =
  s.object<StackInstanceComprehensiveStatus>(
    {
      detailedStatus: s.optional(s.lazy(() => detailedStatusAwsCloudFormationStackInstanceApiSchema)),
      _keysMap: {
        detailedStatus: "DetailedStatus",
      },
    },
    { additionalProperties: s.json() },
  );
