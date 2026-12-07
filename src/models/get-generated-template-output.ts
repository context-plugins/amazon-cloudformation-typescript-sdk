import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsCloudFormationGeneratedTemplateApiSchema,
  type StatusAwsCloudFormationGeneratedTemplateApi,
} from "./status-aws-cloud-formation-generated-template-api.js";

export type GetGeneratedTemplateOutput = {
  /**
   * The status of the template generation. Supported values are: CreatePending - the creation of
   * the template is pending. CreateInProgress - the creation of the template is in progress.
   * DeletePending - the deletion of the template is pending. DeleteInProgress - the deletion of the
   * template is in progress. UpdatePending - the update of the template is pending.
   * UpdateInProgress - the update of the template is in progress. Failed - the template operation
   * failed. Complete - the template operation is complete.
   */
  status?: StatusAwsCloudFormationGeneratedTemplateApi;
  /**
   * The template body of the generated template, in the language specified by the Language
   * parameter.
   */
  templateBody?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getGeneratedTemplateOutputSchema: Schema<GetGeneratedTemplateOutput> =
  s.object<GetGeneratedTemplateOutput>(
    {
      status: s.optional(s.lazy(() => statusAwsCloudFormationGeneratedTemplateApiSchema)),
      templateBody: s.optional(s.string()),
      _keysMap: {
        status: "Status",
        templateBody: "TemplateBody",
      },
    },
    { additionalProperties: s.json() },
  );
