import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceDefinition = {
  /**
   * The type of the resource, such as AWS::DynamoDB::Table. For the list of supported resources,
   * see Resource type support for imports and drift detection in the CloudFormation User Guide
   */
  resourceType: string;
  /** The logical resource id for this resource in the generated template. */
  logicalResourceId?: string;
  /**
   * A list of up to 256 key-value pairs that identifies the scanned resource. The key is the name
   * of one of the primary identifiers for the resource. (Primary identifiers are specified in the
   * primaryIdentifier list in the resource schema.) The value is the value of that primary
   * identifier. For example, for a AWS::DynamoDB::Table resource, the primary identifiers is
   * TableName so the key-value pair could be "TableName": "MyDDBTable". For more information, see
   * primaryIdentifier in the CloudFormation Command Line Interface (CLI) User Guide.
   */
  resourceIdentifier: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceDefinitionSchema: Schema<ResourceDefinition> = s.object<ResourceDefinition>(
  {
    resourceType: s.string(),
    logicalResourceId: s.optional(s.string()),
    resourceIdentifier: s.record(s.string(), s.string()),
    _keysMap: {
      resourceType: "ResourceType",
      logicalResourceId: "LogicalResourceId",
      resourceIdentifier: "ResourceIdentifier",
    },
  },
  { additionalProperties: s.json() },
);
