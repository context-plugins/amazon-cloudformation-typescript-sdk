import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeStackDriftDetectionStatusInput = {
  /**
   * The ID of the drift detection results of this operation. CloudFormation generates new results,
   * with a new drift detection ID, each time this operation is run. However, the number of drift
   * results CloudFormation retains for any given stack, and for how long, may vary.
   */
  stackDriftDetectionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeStackDriftDetectionStatusInputSchema: Schema<DescribeStackDriftDetectionStatusInput> =
  s.object<DescribeStackDriftDetectionStatusInput>(
    {
      stackDriftDetectionId: s.string(),
      _keysMap: {
        stackDriftDetectionId: "StackDriftDetectionId",
      },
    },
    { additionalProperties: s.json() },
  );
