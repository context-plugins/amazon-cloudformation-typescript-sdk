import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capabilitySchema, type Capability } from "./capability.js";
import { parameterDeclarationSchema, type ParameterDeclaration } from "./parameter-declaration.js";
import {
  resourceIdentifierSummarySchema,
  type ResourceIdentifierSummary,
} from "./resource-identifier-summary.js";
import { warningsSchema, type Warnings } from "./warnings.js";

export type GetTemplateSummaryOutput = {
  /** A list of parameter declarations that describe various properties for each parameter. */
  parameters?: ParameterDeclaration[];
  /** The value that's defined in the Description property of the template. */
  description?: string;
  /**
   * The capabilities found within the template. If your template contains IAM resources, you must
   * specify the CAPABILITY_IAM or CAPABILITY_NAMED_IAM value for this parameter when you use the
   * CreateStack or UpdateStack actions with your template; otherwise, those actions return an
   * InsufficientCapabilities error. For more information, see Acknowledging IAM resources in
   * CloudFormation templates.
   */
  capabilities?: Capability[];
  /** The list of resources that generated the values in the Capabilities response element. */
  capabilitiesReason?: string;
  /**
   * A list of all the template resource types that are defined in the template, such as
   * AWS::EC2::Instance, AWS::Dynamo::Table, and Custom::MyCustomInstance.
   */
  resourceTypes?: string[];
  /**
   * The Amazon Web Services template format version, which identifies the capabilities of the
   * template.
   */
  version?: string;
  /** The value that's defined for the Metadata property of the template. */
  metadata?: string;
  /** A list of the transforms that are declared in the template. */
  declaredTransforms?: string[];
  /**
   * A list of resource identifier summaries that describe the target resources of an import
   * operation and the properties you can provide during the import to identify the target
   * resources. For example, BucketName is a possible identifier property for an AWS::S3::Bucket
   * resource.
   */
  resourceIdentifierSummaries?: ResourceIdentifierSummary[];
  warnings?: Warnings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTemplateSummaryOutputSchema: Schema<GetTemplateSummaryOutput> =
  s.object<GetTemplateSummaryOutput>(
    {
      parameters: s.optional(s.array(s.lazy(() => parameterDeclarationSchema))),
      description: s.optional(s.string()),
      capabilities: s.optional(s.array(s.lazy(() => capabilitySchema))),
      capabilitiesReason: s.optional(s.string()),
      resourceTypes: s.optional(s.array(s.string())),
      version: s.optional(s.string()),
      metadata: s.optional(s.string()),
      declaredTransforms: s.optional(s.array(s.string())),
      resourceIdentifierSummaries: s.optional(s.array(s.lazy(() => resourceIdentifierSummarySchema))),
      warnings: s.optional(s.lazy(() => warningsSchema)),
      _keysMap: {
        parameters: "Parameters",
        description: "Description",
        capabilities: "Capabilities",
        capabilitiesReason: "CapabilitiesReason",
        resourceTypes: "ResourceTypes",
        version: "Version",
        metadata: "Metadata",
        declaredTransforms: "DeclaredTransforms",
        resourceIdentifierSummaries: "ResourceIdentifierSummaries",
        warnings: "Warnings",
      },
    },
    { additionalProperties: s.json() },
  );
