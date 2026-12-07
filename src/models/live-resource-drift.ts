import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LiveResourceDrift = {
  /** The configuration value from the previous CloudFormation deployment. */
  previousValue?: string;
  /** The current live configuration value of the resource property. */
  actualValue?: string;
  /** The timestamp when drift was detected for this resource property. */
  driftDetectionTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const liveResourceDriftSchema: Schema<LiveResourceDrift> = s.object<LiveResourceDrift>(
  {
    previousValue: s.optional(s.string()),
    actualValue: s.optional(s.string()),
    driftDetectionTimestamp: s.optional(s.dateTime()),
    _keysMap: {
      previousValue: "PreviousValue",
      actualValue: "ActualValue",
      driftDetectionTimestamp: "DriftDetectionTimestamp",
    },
  },
  { additionalProperties: s.json() },
);
