import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { parameterSchema, type Parameter } from "./parameter.js";

export type EstimateTemplateCostInput = {
  /**
   * Structure that contains the template body with a minimum length of 1 byte and a maximum length
   * of 51,200 bytes. Conditional: You must pass TemplateBody or TemplateURL. If both are passed,
   * only TemplateBody is used.
   */
  templateBody?: string;
  /**
   * The URL of a file that contains the template body. The URL must point to a template that's
   * located in an Amazon S3 bucket or a Systems Manager document. The location for an Amazon S3
   * bucket must start with https://. URLs from S3 static websites are not supported. Conditional:
   * You must pass TemplateURL or TemplateBody. If both are passed, only TemplateBody is used.
   */
  templateUrl?: string;
  /** A list of Parameter structures that specify input parameters. */
  parameters?: Parameter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const estimateTemplateCostInputSchema: Schema<EstimateTemplateCostInput> =
  s.object<EstimateTemplateCostInput>(
    {
      templateBody: s.optional(s.string()),
      templateUrl: s.optional(s.string()),
      parameters: s.optional(s.array(s.lazy(() => parameterSchema))),
      _keysMap: {
        templateBody: "TemplateBody",
        templateUrl: "TemplateURL",
        parameters: "Parameters",
      },
    },
    { additionalProperties: s.json() },
  );
