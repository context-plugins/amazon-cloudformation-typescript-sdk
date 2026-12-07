import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetectStackResourceDriftInput = {
  /** The name of the stack to which the resource belongs. */
  stackName: string;
  /** The logical name of the resource for which to return drift information. */
  logicalResourceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectStackResourceDriftInputSchema: Schema<DetectStackResourceDriftInput> =
  s.object<DetectStackResourceDriftInput>(
    {
      stackName: s.string(),
      logicalResourceId: s.string(),
      _keysMap: {
        stackName: "StackName",
        logicalResourceId: "LogicalResourceId",
      },
    },
    { additionalProperties: s.json() },
  );
