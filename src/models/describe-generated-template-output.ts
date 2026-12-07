import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceDetailSchema, type ResourceDetail } from "./resource-detail.js";
import {
  statusAwsCloudFormationGeneratedTemplateApiSchema,
  type StatusAwsCloudFormationGeneratedTemplateApi,
} from "./status-aws-cloud-formation-generated-template-api.js";
import { templateConfigurationSchema, type TemplateConfiguration } from "./template-configuration.js";
import { templateProgressSchema, type TemplateProgress } from "./template-progress.js";

export type DescribeGeneratedTemplateOutput = {
  /**
   * The Amazon Resource Name (ARN) of the generated template. The format is
   * arn:${Partition}:cloudformation:${Region}:${Account}:generatedtemplate/${Id}. For example,
   * arn:aws:cloudformation:us-east-1:123456789012:generatedtemplate/2e8465c1-9a80-43ea-a3a3-4f2d692fe6dc
   * .
   */
  generatedTemplateId?: string;
  /** The name of the generated template. */
  generatedTemplateName?: string;
  /** A list of objects describing the details of the resources in the template generation. */
  resources?: ResourceDetail[];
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
  progress?: TemplateProgress;
  /** The stack ARN of the base stack if a base stack was provided when generating the template. */
  stackId?: string;
  templateConfiguration?: TemplateConfiguration;
  /**
   * The number of warnings generated for this template. The warnings are found in the details of
   * each of the resources in the template.
   */
  totalWarnings?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeGeneratedTemplateOutputSchema: Schema<DescribeGeneratedTemplateOutput> =
  s.object<DescribeGeneratedTemplateOutput>(
    {
      generatedTemplateId: s.optional(s.string()),
      generatedTemplateName: s.optional(s.string()),
      resources: s.optional(s.array(s.lazy(() => resourceDetailSchema))),
      status: s.optional(s.lazy(() => statusAwsCloudFormationGeneratedTemplateApiSchema)),
      statusReason: s.optional(s.string()),
      creationTime: s.optional(s.dateTime()),
      lastUpdatedTime: s.optional(s.dateTime()),
      progress: s.optional(s.lazy(() => templateProgressSchema)),
      stackId: s.optional(s.string()),
      templateConfiguration: s.optional(s.lazy(() => templateConfigurationSchema)),
      totalWarnings: s.optional(s.int()),
      _keysMap: {
        generatedTemplateId: "GeneratedTemplateId",
        generatedTemplateName: "GeneratedTemplateName",
        resources: "Resources",
        status: "Status",
        statusReason: "StatusReason",
        creationTime: "CreationTime",
        lastUpdatedTime: "LastUpdatedTime",
        progress: "Progress",
        stackId: "StackId",
        templateConfiguration: "TemplateConfiguration",
        totalWarnings: "TotalWarnings",
      },
    },
    { additionalProperties: s.json() },
  );
