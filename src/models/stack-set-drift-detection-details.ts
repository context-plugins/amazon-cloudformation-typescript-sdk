import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { driftDetectionStatusSchema, type DriftDetectionStatus } from "./drift-detection-status.js";
import {
  driftStatusAwsCloudFormationStackSetApiSchema,
  type DriftStatusAwsCloudFormationStackSetApi,
} from "./drift-status-aws-cloud-formation-stack-set-api.js";

export type StackSetDriftDetectionDetails = {
  /**
   * Status of the StackSet's actual configuration compared to its expected template and parameter
   * configuration. DRIFTED: One or more of the stack instances belonging to the StackSet differs
   * from the expected template and parameter configuration. A stack instance is considered to have
   * drifted if one or more of the resources in the associated stack have drifted. NOT_CHECKED:
   * CloudFormation hasn't checked the StackSet for drift. IN_SYNC: All of the stack instances
   * belonging to the StackSet stack match the expected template and parameter configuration.
   */
  driftStatus?: DriftStatusAwsCloudFormationStackSetApi;
  /**
   * The status of the StackSet drift detection operation. COMPLETED: The drift detection operation
   * completed without failing on any stack instances. FAILED: The drift detection operation
   * exceeded the specified failure tolerance. PARTIAL_SUCCESS: The drift detection operation
   * completed without exceeding the failure tolerance for the operation. IN_PROGRESS: The drift
   * detection operation is currently being performed. STOPPED: The user has canceled the drift
   * detection operation.
   */
  driftDetectionStatus?: DriftDetectionStatus;
  /**
   * Most recent time when CloudFormation performed a drift detection operation on the StackSet.
   * This value will be NULL for any StackSet that drift detection hasn't yet been performed on.
   */
  lastDriftCheckTimestamp?: Date;
  /**
   * The total number of stack instances belonging to this StackSet. The total number of stack
   * instances is equal to the total of: Stack instances that match the StackSet configuration.
   * Stack instances that have drifted from the StackSet configuration. Stack instances where the
   * drift detection operation has failed. Stack instances currently being checked for drift.
   */
  totalStackInstancesCount?: number;
  /**
   * The number of stack instances that have drifted from the expected template and parameter
   * configuration of the StackSet. A stack instance is considered to have drifted if one or more of
   * the resources in the associated stack don't match their expected configuration.
   */
  driftedStackInstancesCount?: number;
  /**
   * The number of stack instances which match the expected template and parameter configuration of
   * the StackSet.
   */
  inSyncStackInstancesCount?: number;
  /** The number of stack instances that are currently being checked for drift. */
  inProgressStackInstancesCount?: number;
  /** The number of stack instances for which the drift detection operation failed. */
  failedStackInstancesCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stackSetDriftDetectionDetailsSchema: Schema<StackSetDriftDetectionDetails> =
  s.object<StackSetDriftDetectionDetails>(
    {
      driftStatus: s.optional(s.lazy(() => driftStatusAwsCloudFormationStackSetApiSchema)),
      driftDetectionStatus: s.optional(s.lazy(() => driftDetectionStatusSchema)),
      lastDriftCheckTimestamp: s.optional(s.dateTime()),
      totalStackInstancesCount: s.optional(s.int()),
      driftedStackInstancesCount: s.optional(s.int()),
      inSyncStackInstancesCount: s.optional(s.int()),
      inProgressStackInstancesCount: s.optional(s.int()),
      failedStackInstancesCount: s.optional(s.int()),
      _keysMap: {
        driftStatus: "DriftStatus",
        driftDetectionStatus: "DriftDetectionStatus",
        lastDriftCheckTimestamp: "LastDriftCheckTimestamp",
        totalStackInstancesCount: "TotalStackInstancesCount",
        driftedStackInstancesCount: "DriftedStackInstancesCount",
        inSyncStackInstancesCount: "InSyncStackInstancesCount",
        inProgressStackInstancesCount: "InProgressStackInstancesCount",
        failedStackInstancesCount: "FailedStackInstancesCount",
      },
    },
    { additionalProperties: s.json() },
  );
