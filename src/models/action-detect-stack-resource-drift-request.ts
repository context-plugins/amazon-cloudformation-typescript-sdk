import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDetectStackResourceDriftRequest = {
  /** @default "DetectStackResourceDrift" */
  action?: "DetectStackResourceDrift";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The name of the stack to which the resource belongs. */
  stackName: string;
  /** The logical name of the resource for which to return drift information. */
  logicalResourceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDetectStackResourceDriftRequestSchema: Schema<ActionDetectStackResourceDriftRequest> =
  s.object<ActionDetectStackResourceDriftRequest>(
    {
      action: s.defaulted(s.literal("DetectStackResourceDrift"), "DetectStackResourceDrift"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackName: s.string(),
      logicalResourceId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackName: "StackName",
        logicalResourceId: "LogicalResourceId",
      },
    },
    { additionalProperties: s.json() },
  );
