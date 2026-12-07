import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetectStackDriftInput = {
  /** The name of the stack for which you want to detect drift. */
  stackName: string;
  /** The logical names of any resources you want to use as filters. */
  logicalResourceIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectStackDriftInputSchema: Schema<DetectStackDriftInput> = s.object<DetectStackDriftInput>(
  {
    stackName: s.string(),
    logicalResourceIds: s.optional(s.array(s.string())),
    _keysMap: {
      stackName: "StackName",
      logicalResourceIds: "LogicalResourceIds",
    },
  },
  { additionalProperties: s.json() },
);
