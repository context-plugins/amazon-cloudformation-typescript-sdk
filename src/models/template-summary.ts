import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAwsCloudFormationGeneratedTemplateApiSchema,
  type StatusAwsCloudFormationGeneratedTemplateApi,
} from "./status-aws-cloud-formation-generated-template-api.js";

export type TemplateSummary = {
  /**
   * The Amazon Resource Name (ARN) of the generated template. The format is
   * arn:${Partition}:cloudformation:${Region}:${Account}:generatedtemplate/${Id}. For example,
   * arn:aws:cloudformation:us-east-1:123456789012:generatedtemplate/2e8465c1-9a80-43ea-a3a3-4f2d692fe6dc
   * .
   */
  generatedTemplateId?: string;
  /** The name of the generated template. */
  generatedTemplateName?: string;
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
   * The reason for the current template generation status. This will provide more details if a
   * failure happened.
   */
  statusReason?: string;
  /** The time the generated template was created. */
  creationTime?: Date;
  /** The time the generated template was last updated. */
  lastUpdatedTime?: Date;
  /**
   * The number of resources in the generated template. This is a total of resources in pending,
   * in-progress, completed, and failed states.
   */
  numberOfResources?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const templateSummarySchema: Schema<TemplateSummary> = s.object<TemplateSummary>(
  {
    generatedTemplateId: s.optional(s.string()),
    generatedTemplateName: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAwsCloudFormationGeneratedTemplateApiSchema)),
    statusReason: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    lastUpdatedTime: s.optional(s.dateTime()),
    numberOfResources: s.optional(s.int()),
    _keysMap: {
      generatedTemplateId: "GeneratedTemplateId",
      generatedTemplateName: "GeneratedTemplateName",
      status: "Status",
      statusReason: "StatusReason",
      creationTime: "CreationTime",
      lastUpdatedTime: "LastUpdatedTime",
      numberOfResources: "NumberOfResources",
    },
  },
  { additionalProperties: s.json() },
);
