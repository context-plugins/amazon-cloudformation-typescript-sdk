import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { severityLevelSchema, type SeverityLevel } from "./severity-level.js";
import { statusAnnotationSchema, type StatusAnnotation } from "./status-annotation.js";

export type Annotation = {
  /**
   * An identifier for the evaluation logic that was used when invoking the Hook. For Control Tower,
   * this is the control ID. For Guard, this is the rule ID. For Lambda and custom Hooks, this is a
   * user-defined identifier.
   */
  annotationName?: string;
  /** The status of the Hook invocation from the downstream service. */
  status?: StatusAnnotation;
  /**
   * The explanation for the specific status assigned to this Hook invocation. For example, "Bucket
   * does not block public access".
   */
  statusMessage?: string;
  /**
   * Suggests what to change if your Hook returns a FAILED status. For example, "Block public access
   * to the bucket".
   */
  remediationMessage?: string;
  /** A URL that you can access for additional remediation guidance. */
  remediationLink?: string;
  /** The relative risk associated with any violations of this type. */
  severityLevel?: SeverityLevel;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const annotationSchema: Schema<Annotation> = s.object<Annotation>(
  {
    annotationName: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAnnotationSchema)),
    statusMessage: s.optional(s.string()),
    remediationMessage: s.optional(s.string()),
    remediationLink: s.optional(s.string()),
    severityLevel: s.optional(s.lazy(() => severityLevelSchema)),
    _keysMap: {
      annotationName: "AnnotationName",
      status: "Status",
      statusMessage: "StatusMessage",
      remediationMessage: "RemediationMessage",
      remediationLink: "RemediationLink",
      severityLevel: "SeverityLevel",
    },
  },
  { additionalProperties: s.json() },
);
