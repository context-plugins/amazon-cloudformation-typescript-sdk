import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ValidateTemplateInput = {
  /**
   * Structure that contains the template body with a minimum length of 1 byte and a maximum length
   * of 51,200 bytes. Conditional: You must pass TemplateURL or TemplateBody. If both are passed,
   * only TemplateBody is used.
   */
  templateBody?: string;
  /**
   * The URL of a file that contains the template body. The URL must point to a template (max size:
   * 1 MB) that is located in an Amazon S3 bucket or a Systems Manager document. The location for an
   * Amazon S3 bucket must start with https://. Conditional: You must pass TemplateURL or
   * TemplateBody. If both are passed, only TemplateBody is used.
   */
  templateUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validateTemplateInputSchema: Schema<ValidateTemplateInput> = s.object<ValidateTemplateInput>(
  {
    templateBody: s.optional(s.string()),
    templateUrl: s.optional(s.string()),
    _keysMap: {
      templateBody: "TemplateBody",
      templateUrl: "TemplateURL",
    },
  },
  { additionalProperties: s.json() },
);
