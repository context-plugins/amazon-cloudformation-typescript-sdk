import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EstimateTemplateCostOutput = {
  /**
   * An Amazon Web Services Simple Monthly Calculator URL with a query string that describes the
   * resources required to run the template.
   */
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const estimateTemplateCostOutputSchema: Schema<EstimateTemplateCostOutput> =
  s.object<EstimateTemplateCostOutput>(
    {
      url: s.optional(s.string()),
      _keysMap: {
        url: "Url",
      },
    },
    { additionalProperties: s.json() },
  );
