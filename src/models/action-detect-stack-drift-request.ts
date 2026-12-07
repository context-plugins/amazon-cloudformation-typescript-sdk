import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDetectStackDriftRequest = {
  /** @default "DetectStackDrift" */
  action?: "DetectStackDrift";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The name of the stack for which you want to detect drift. */
  stackName: string;
  /** The logical names of any resources you want to use as filters. */
  logicalResourceIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDetectStackDriftRequestSchema: Schema<ActionDetectStackDriftRequest> =
  s.object<ActionDetectStackDriftRequest>(
    {
      action: s.defaulted(s.literal("DetectStackDrift"), "DetectStackDrift"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackName: s.string(),
      logicalResourceIds: s.optional(s.array(s.string())),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackName: "StackName",
        logicalResourceIds: "LogicalResourceIds",
      },
    },
    { additionalProperties: s.json() },
  );
