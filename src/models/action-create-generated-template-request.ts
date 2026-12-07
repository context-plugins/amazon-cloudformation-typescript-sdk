import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceDefinitionSchema, type ResourceDefinition } from "./resource-definition.js";
import { templateConfigurationSchema, type TemplateConfiguration } from "./template-configuration.js";

export type ActionCreateGeneratedTemplateRequest = {
  /** @default "CreateGeneratedTemplate" */
  action?: "CreateGeneratedTemplate";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * An optional list of resources to be included in the generated template. If no resources are
   * specified,the template will be created without any resources. Resources can be added to the
   * template using the UpdateGeneratedTemplate API action.
   */
  resources?: ResourceDefinition[];
  /** The name assigned to the generated template. */
  generatedTemplateName: string;
  /** An optional name or ARN of a stack to use as the base stack for the generated template. */
  stackName?: string;
  templateConfiguration?: TemplateConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateGeneratedTemplateRequestSchema: Schema<ActionCreateGeneratedTemplateRequest> =
  s.object<ActionCreateGeneratedTemplateRequest>(
    {
      action: s.defaulted(s.literal("CreateGeneratedTemplate"), "CreateGeneratedTemplate"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      resources: s.optional(s.array(s.lazy(() => resourceDefinitionSchema))),
      generatedTemplateName: s.string(),
      stackName: s.optional(s.string()),
      templateConfiguration: s.optional(s.lazy(() => templateConfigurationSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        resources: "Resources",
        generatedTemplateName: "GeneratedTemplateName",
        stackName: "StackName",
        templateConfiguration: "TemplateConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
