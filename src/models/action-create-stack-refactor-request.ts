import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceMappingAwsCloudFormationStackRefactorApiSchema,
  type ResourceMappingAwsCloudFormationStackRefactorApi,
} from "./resource-mapping-aws-cloud-formation-stack-refactor-api.js";
import { stackDefinitionSchema, type StackDefinition } from "./stack-definition.js";

export type ActionCreateStackRefactorRequest = {
  /** @default "CreateStackRefactor" */
  action?: "CreateStackRefactor";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** A description to help you identify the stack refactor. */
  description?: string;
  /** Determines if a new stack is created with the refactor. */
  enableStackCreation?: boolean;
  /** The mappings for the stack resource Source and stack resource Destination. */
  resourceMappings?: ResourceMappingAwsCloudFormationStackRefactorApi[];
  /** The stacks being refactored. */
  stackDefinitions: StackDefinition[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateStackRefactorRequestSchema: Schema<ActionCreateStackRefactorRequest> =
  s.object<ActionCreateStackRefactorRequest>(
    {
      action: s.defaulted(s.literal("CreateStackRefactor"), "CreateStackRefactor"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      description: s.optional(s.string()),
      enableStackCreation: s.optional(s.boolean()),
      resourceMappings: s.optional(
        s.array(s.lazy(() => resourceMappingAwsCloudFormationStackRefactorApiSchema)),
      ),
      stackDefinitions: s.array(s.lazy(() => stackDefinitionSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        description: "Description",
        enableStackCreation: "EnableStackCreation",
        resourceMappings: "ResourceMappings",
        stackDefinitions: "StackDefinitions",
      },
    },
    { additionalProperties: s.json() },
  );
