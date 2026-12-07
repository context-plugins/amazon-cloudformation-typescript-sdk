import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeStackDriftDetectionStatusRequest = {
  /** @default "DescribeStackDriftDetectionStatus" */
  action?: "DescribeStackDriftDetectionStatus";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The ID of the drift detection results of this operation. CloudFormation generates new results,
   * with a new drift detection ID, each time this operation is run. However, the number of drift
   * results CloudFormation retains for any given stack, and for how long, may vary.
   */
  stackDriftDetectionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeStackDriftDetectionStatusRequestSchema: Schema<ActionDescribeStackDriftDetectionStatusRequest> =
  s.object<ActionDescribeStackDriftDetectionStatusRequest>(
    {
      action: s.defaulted(
        s.literal("DescribeStackDriftDetectionStatus"),
        "DescribeStackDriftDetectionStatus",
      ),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackDriftDetectionId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackDriftDetectionId: "StackDriftDetectionId",
      },
    },
    { additionalProperties: s.json() },
  );
