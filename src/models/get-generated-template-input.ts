import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formatSchema, type Format } from "./format.js";

export type GetGeneratedTemplateInput = {
  /** The language to use to retrieve for the generated template. Supported values are: JSON YAML */
  format?: Format;
  /**
   * The name or Amazon Resource Name (ARN) of the generated template. The format is
   * arn:${Partition}:cloudformation:${Region}:${Account}:generatedtemplate/${Id}. For example,
   * arn:aws:cloudformation:us-east-1:123456789012:generatedtemplate/2e8465c1-9a80-43ea-a3a3-4f2d692fe6dc
   * .
   */
  generatedTemplateName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getGeneratedTemplateInputSchema: Schema<GetGeneratedTemplateInput> =
  s.object<GetGeneratedTemplateInput>(
    {
      format: s.optional(s.lazy(() => formatSchema)),
      generatedTemplateName: s.string(),
      _keysMap: {
        format: "Format",
        generatedTemplateName: "GeneratedTemplateName",
      },
    },
    { additionalProperties: s.json() },
  );
