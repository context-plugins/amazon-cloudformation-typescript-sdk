import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the Hook invocation from the downstream service. */
export const StatusAnnotation = {
  Passed: "PASSED",
  Failed: "FAILED",
  Skipped: "SKIPPED",
} as const;
export type StatusAnnotation = (typeof StatusAnnotation)[keyof typeof StatusAnnotation] | (string & {});

export const statusAnnotationSchema: EnumSchema<StatusAnnotation> =
  s.enumOf<StatusAnnotation>(StatusAnnotation);
