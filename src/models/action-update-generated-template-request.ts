import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceDefinitionSchema, type ResourceDefinition } from "./resource-definition.js";
import { templateConfigurationSchema, type TemplateConfiguration } from "./template-configuration.js";

export type ActionUpdateGeneratedTemplateRequest = {
  /** @default "UpdateGeneratedTemplate" */
  action?: "UpdateGeneratedTemplate";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The name or Amazon Resource Name (ARN) of a generated template. */
  generatedTemplateName: string;
  /** An optional new name to assign to the generated template. */
  newGeneratedTemplateName?: string;
  /** An optional list of resources to be added to the generated template. */
  addResources?: ResourceDefinition[];
  /** A list of logical ids for resources to remove from the generated template. */
  removeResources?: string[];
  /**
   * If true, update the resource properties in the generated template with their current live
   * state. This feature is useful when the resource properties in your generated a template does
   * not reflect the live state of the resource properties. This happens when a user update the
   * resource properties after generating a template.
   */
  refreshAllResources?: boolean;
  templateConfiguration?: TemplateConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUpdateGeneratedTemplateRequestSchema: Schema<ActionUpdateGeneratedTemplateRequest> =
  s.object<ActionUpdateGeneratedTemplateRequest>(
    {
      action: s.defaulted(s.literal("UpdateGeneratedTemplate"), "UpdateGeneratedTemplate"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      generatedTemplateName: s.string(),
      newGeneratedTemplateName: s.optional(s.string()),
      addResources: s.optional(s.array(s.lazy(() => resourceDefinitionSchema))),
      removeResources: s.optional(s.array(s.string())),
      refreshAllResources: s.optional(s.boolean()),
      templateConfiguration: s.optional(s.lazy(() => templateConfigurationSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        generatedTemplateName: "GeneratedTemplateName",
        newGeneratedTemplateName: "NewGeneratedTemplateName",
        addResources: "AddResources",
        removeResources: "RemoveResources",
        refreshAllResources: "RefreshAllResources",
        templateConfiguration: "TemplateConfiguration",
      },
    },
    { additionalProperties: s.json() },
  );
