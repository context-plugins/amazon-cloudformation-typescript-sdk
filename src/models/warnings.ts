import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Warnings = {
  /**
   * A list of all of the unrecognized resource types. This is only returned if the
   * TemplateSummaryConfig parameter has the TreatUnrecognizedResourceTypesAsWarning configuration
   * set to True.
   */
  unrecognizedResourceTypes?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const warningsSchema: Schema<Warnings> = s.object<Warnings>(
  {
    unrecognizedResourceTypes: s.optional(s.array(s.string())),
    _keysMap: {
      unrecognizedResourceTypes: "UnrecognizedResourceTypes",
    },
  },
  { additionalProperties: s.json() },
);
