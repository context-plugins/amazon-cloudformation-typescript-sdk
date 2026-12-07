import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetectStackSetDriftOutput = {
  /**
   * The ID of the drift detection StackSet operation. You can use this operation ID with
   * DescribeStackSetOperation to monitor the progress of the drift detection operation.
   */
  operationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectStackSetDriftOutputSchema: Schema<DetectStackSetDriftOutput> =
  s.object<DetectStackSetDriftOutput>(
    {
      operationId: s.optional(s.string()),
      _keysMap: {
        operationId: "OperationId",
      },
    },
    { additionalProperties: s.json() },
  );
