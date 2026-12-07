import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stackResourceDriftSchema, type StackResourceDrift } from "./stack-resource-drift.js";

export type DetectStackResourceDriftOutput = {
  stackResourceDrift: StackResourceDrift;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detectStackResourceDriftOutputSchema: Schema<DetectStackResourceDriftOutput> =
  s.object<DetectStackResourceDriftOutput>(
    {
      stackResourceDrift: stackResourceDriftSchema,
      _keysMap: {
        stackResourceDrift: "StackResourceDrift",
      },
    },
    { additionalProperties: s.json() },
  );
