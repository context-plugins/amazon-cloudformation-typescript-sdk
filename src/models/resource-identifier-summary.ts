import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceIdentifierSummary = {
  /** The template resource type of the target resources, such as AWS::S3::Bucket. */
  resourceType?: string;
  /**
   * The logical IDs of the target resources of the specified ResourceType, as defined in the import
   * template.
   */
  logicalResourceIds?: string[];
  /**
   * The resource properties you can provide during the import to identify your target resources.
   * For example, BucketName is a possible identifier property for AWS::S3::Bucket resources.
   */
  resourceIdentifiers?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceIdentifierSummarySchema: Schema<ResourceIdentifierSummary> =
  s.object<ResourceIdentifierSummary>(
    {
      resourceType: s.optional(s.string()),
      logicalResourceIds: s.optional(s.array(s.string())),
      resourceIdentifiers: s.optional(s.array(s.string())),
      _keysMap: {
        resourceType: "ResourceType",
        logicalResourceIds: "LogicalResourceIds",
        resourceIdentifiers: "ResourceIdentifiers",
      },
    },
    { additionalProperties: s.json() },
  );
