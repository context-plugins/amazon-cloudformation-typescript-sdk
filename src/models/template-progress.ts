import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TemplateProgress = {
  /** The number of resources that succeeded the template generation. */
  resourcesSucceeded?: number;
  /** The number of resources that failed the template generation. */
  resourcesFailed?: number;
  /** The number of resources that are in-process for the template generation. */
  resourcesProcessing?: number;
  /** The number of resources that are still pending the template generation. */
  resourcesPending?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const templateProgressSchema: Schema<TemplateProgress> = s.object<TemplateProgress>(
  {
    resourcesSucceeded: s.optional(s.int()),
    resourcesFailed: s.optional(s.int()),
    resourcesProcessing: s.optional(s.int()),
    resourcesPending: s.optional(s.int()),
    _keysMap: {
      resourcesSucceeded: "ResourcesSucceeded",
      resourcesFailed: "ResourcesFailed",
      resourcesProcessing: "ResourcesProcessing",
      resourcesPending: "ResourcesPending",
    },
  },
  { additionalProperties: s.json() },
);
