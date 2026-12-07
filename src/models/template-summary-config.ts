import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TemplateSummaryConfig = {
  /**
   * If set to True, any unrecognized resource types generate warnings and not an error. Any
   * unrecognized resource types are returned in the Warnings output parameter.
   */
  treatUnrecognizedResourceTypesAsWarnings?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const templateSummaryConfigSchema: Schema<TemplateSummaryConfig> = s.object<TemplateSummaryConfig>(
  {
    treatUnrecognizedResourceTypesAsWarnings: s.optional(s.boolean()),
    _keysMap: {
      treatUnrecognizedResourceTypesAsWarnings: "TreatUnrecognizedResourceTypesAsWarnings",
    },
  },
  { additionalProperties: s.json() },
);
