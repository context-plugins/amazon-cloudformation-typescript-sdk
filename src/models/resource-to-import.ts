import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceToImport = {
  /**
   * The type of resource to import into your stack, such as AWS::S3::Bucket. For a list of
   * supported resource types, see Resource type support for imports and drift detection in the
   * CloudFormation User Guide.
   */
  resourceType: string;
  /** The logical ID of the target resource as specified in the template. */
  logicalResourceId: string;
  /**
   * A key-value pair that identifies the target resource. The key is an identifier property (for
   * example, BucketName for AWS::S3::Bucket resources) and the value is the actual property value
   * (for example, MyS3Bucket).
   */
  resourceIdentifier: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceToImportSchema: Schema<ResourceToImport> = s.object<ResourceToImport>(
  {
    resourceType: s.string(),
    logicalResourceId: s.string(),
    resourceIdentifier: s.record(s.string(), s.string()),
    _keysMap: {
      resourceType: "ResourceType",
      logicalResourceId: "LogicalResourceId",
      resourceIdentifier: "ResourceIdentifier",
    },
  },
  { additionalProperties: s.json() },
);
