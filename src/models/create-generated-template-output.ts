import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateGeneratedTemplateOutput = {
  /** The ID of the generated template. */
  generatedTemplateId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createGeneratedTemplateOutputSchema: Schema<CreateGeneratedTemplateOutput> =
  s.object<CreateGeneratedTemplateOutput>(
    {
      generatedTemplateId: s.optional(s.string()),
      _keysMap: {
        generatedTemplateId: "GeneratedTemplateId",
      },
    },
    { additionalProperties: s.json() },
  );
