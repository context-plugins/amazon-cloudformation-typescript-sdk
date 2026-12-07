import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StackSetOperationStatusDetails = {
  /** The number of stack instances for which the StackSet operation failed. */
  failedStackInstancesCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stackSetOperationStatusDetailsSchema: Schema<StackSetOperationStatusDetails> =
  s.object<StackSetOperationStatusDetails>(
    {
      failedStackInstancesCount: s.optional(s.int()),
      _keysMap: {
        failedStackInstancesCount: "FailedStackInstancesCount",
      },
    },
    { additionalProperties: s.json() },
  );
