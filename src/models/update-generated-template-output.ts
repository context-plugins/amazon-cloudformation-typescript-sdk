import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateGeneratedTemplateOutput = {
  /**
   * The Amazon Resource Name (ARN) of the generated template. The format is
   * arn:${Partition}:cloudformation:${Region}:${Account}:generatedtemplate/${Id}. For example,
   * arn:aws:cloudformation:us-east-1:123456789012:generatedtemplate/2e8465c1-9a80-43ea-a3a3-4f2d692fe6dc
   * .
   */
  generatedTemplateId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateGeneratedTemplateOutputSchema: Schema<UpdateGeneratedTemplateOutput> =
  s.object<UpdateGeneratedTemplateOutput>(
    {
      generatedTemplateId: s.optional(s.string()),
      _keysMap: {
        generatedTemplateId: "GeneratedTemplateId",
      },
    },
    { additionalProperties: s.json() },
  );
