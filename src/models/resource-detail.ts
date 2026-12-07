import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceStatusSchema, type ResourceStatus } from "./resource-status.js";
import { warningDetailSchema, type WarningDetail } from "./warning-detail.js";

export type ResourceDetail = {
  /**
   * The type of the resource, such as AWS::DynamoDB::Table. For the list of supported resources,
   * see Resource type support for imports and drift detection In the CloudFormation User Guide
   */
  resourceType?: string;
  /** The logical id for this resource in the final generated template. */
  logicalResourceId?: string;
  /**
   * A list of up to 256 key-value pairs that identifies the resource in the generated template. The
   * key is the name of one of the primary identifiers for the resource. (Primary identifiers are
   * specified in the primaryIdentifier list in the resource schema.) The value is the value of that
   * primary identifier. For example, for a AWS::DynamoDB::Table resource, the primary identifiers
   * is TableName so the key-value pair could be "TableName": "MyDDBTable". For more information,
   * see primaryIdentifier in the CloudFormation Command Line Interface (CLI) User Guide.
   */
  resourceIdentifier?: Record<string, string>;
  /**
   * Status of the processing of a resource in a generated template. InProgress The resource
   * processing is still in progress. Complete The resource processing is complete. Pending The
   * resource processing is pending. Failed The resource processing has failed.
   */
  resourceStatus?: ResourceStatus;
  /** The reason for the resource detail, providing more information if a failure happened. */
  resourceStatusReason?: string;
  /** The warnings generated for this resource. */
  warnings?: WarningDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceDetailSchema: Schema<ResourceDetail> = s.object<ResourceDetail>(
  {
    resourceType: s.optional(s.string()),
    logicalResourceId: s.optional(s.string()),
    resourceIdentifier: s.optional(s.record(s.string(), s.string())),
    resourceStatus: s.optional(s.lazy(() => resourceStatusSchema)),
    resourceStatusReason: s.optional(s.string()),
    warnings: s.optional(s.array(s.lazy(() => warningDetailSchema))),
    _keysMap: {
      resourceType: "ResourceType",
      logicalResourceId: "LogicalResourceId",
      resourceIdentifier: "ResourceIdentifier",
      resourceStatus: "ResourceStatus",
      resourceStatusReason: "ResourceStatusReason",
      warnings: "Warnings",
    },
  },
  { additionalProperties: s.json() },
);
