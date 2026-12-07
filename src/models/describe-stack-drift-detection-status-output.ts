import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { detectionStatusSchema, type DetectionStatus } from "./detection-status.js";
import {
  stackDriftStatusAwsCloudFormationOperationsApiSchema,
  type StackDriftStatusAwsCloudFormationOperationsApi,
} from "./stack-drift-status-aws-cloud-formation-operations-api.js";

export type DescribeStackDriftDetectionStatusOutput = {
  /** The ID of the stack. */
  stackId: string;
  /**
   * The ID of the drift detection results of this operation. CloudFormation generates new results,
   * with a new drift detection ID, each time this operation is run. However, the number of reports
   * CloudFormation retains for any given stack, and for how long, may vary.
   */
  stackDriftDetectionId: string;
  /**
   * Status of the stack's actual configuration compared to its expected configuration. DRIFTED: The
   * stack differs from its expected template configuration. A stack is considered to have drifted
   * if one or more of its resources have drifted. NOT_CHECKED: CloudFormation hasn't checked if the
   * stack differs from its expected template configuration. IN_SYNC: The stack's actual
   * configuration matches its expected template configuration. UNKNOWN: CloudFormation could not
   * run drift detection for a resource in the stack. See the DetectionStatusReason for details.
   */
  stackDriftStatus?: StackDriftStatusAwsCloudFormationOperationsApi;
  /**
   * The status of the stack drift detection operation. DETECTION_COMPLETE: The stack drift
   * detection operation has successfully completed for all resources in the stack that support
   * drift detection. (Resources that don't currently support stack detection remain unchecked.) If
   * you specified logical resource IDs for CloudFormation to use as a filter for the stack drift
   * detection operation, only the resources with those logical IDs are checked for drift.
   * DETECTION_FAILED: The stack drift detection operation has failed for at least one resource in
   * the stack. Results will be available for resources on
   */
  detectionStatus: DetectionStatus;
  /** The reason the stack drift detection operation has its current status. */
  detectionStatusReason?: string;
  /**
   * Total number of stack resources that have drifted. This is NULL until the drift detection
   * operation reaches a status of DETECTION_COMPLETE. This value will be 0 for stacks whose drift
   * status is IN_SYNC.
   */
  driftedStackResourceCount?: number;
  /** Time at which the stack drift detection operation was initiated. */
  timestamp: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeStackDriftDetectionStatusOutputSchema: Schema<DescribeStackDriftDetectionStatusOutput> =
  s.object<DescribeStackDriftDetectionStatusOutput>(
    {
      stackId: s.string(),
      stackDriftDetectionId: s.string(),
      stackDriftStatus: s.optional(s.lazy(() => stackDriftStatusAwsCloudFormationOperationsApiSchema)),
      detectionStatus: detectionStatusSchema,
      detectionStatusReason: s.optional(s.string()),
      driftedStackResourceCount: s.optional(s.int()),
      timestamp: s.dateTime(),
      _keysMap: {
        stackId: "StackId",
        stackDriftDetectionId: "StackDriftDetectionId",
        stackDriftStatus: "StackDriftStatus",
        detectionStatus: "DetectionStatus",
        detectionStatusReason: "DetectionStatusReason",
        driftedStackResourceCount: "DriftedStackResourceCount",
        timestamp: "Timestamp",
      },
    },
    { additionalProperties: s.json() },
  );
