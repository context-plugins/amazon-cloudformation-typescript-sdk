import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeGeneratedTemplateInput = {
  /** The name or Amazon Resource Name (ARN) of a generated template. */
  generatedTemplateName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGeneratedTemplateInputSchema: Schema<DescribeGeneratedTemplateInput> =
  s.object<DescribeGeneratedTemplateInput>(
    {
      generatedTemplateName: s.string(),
      _keysMap: {
        generatedTemplateName: "GeneratedTemplateName",
      },
    },
    { additionalProperties: s.json() },
  );
