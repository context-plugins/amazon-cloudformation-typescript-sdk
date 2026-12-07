import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The relative risk associated with any violations of this type. */
export const SeverityLevel = {
  Informational: "INFORMATIONAL",
  Low: "LOW",
  Medium: "MEDIUM",
  High: "HIGH",
  Critical: "CRITICAL",
} as const;
export type SeverityLevel = (typeof SeverityLevel)[keyof typeof SeverityLevel] | (string & {});

export const severityLevelSchema: EnumSchema<SeverityLevel> = s.enumOf<SeverityLevel>(SeverityLevel);
