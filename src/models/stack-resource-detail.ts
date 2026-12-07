import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { moduleInfoSchema, type ModuleInfo } from "./module-info.js";
import {
  resourceStatusAwsCloudFormationOperationsApiSchema,
  type ResourceStatusAwsCloudFormationOperationsApi,
} from "./resource-status-aws-cloud-formation-operations-api.js";
import {
  stackResourceDriftInformationSchema,
  type StackResourceDriftInformation,
} from "./stack-resource-drift-information.js";

export type StackResourceDetail = {
  /** The name associated with the stack. */
  stackName?: string;
  /** Unique identifier of the stack. */
  stackId?: string;
  /** The logical name of the resource specified in the template. */
  logicalResourceId: string;
  /**
   * The name or unique identifier that corresponds to a physical instance ID of a resource
   * supported by CloudFormation.
   */
  physicalResourceId?: string;
  /**
   * Type of resource. For more information, see Amazon Web Services resource and property types
   * reference in the CloudFormation User Guide.
   */
  resourceType: string;
  /** Time the status was updated. */
  lastUpdatedTimestamp: Date;
  /** Current status of the resource. */
  resourceStatus: ResourceStatusAwsCloudFormationOperationsApi;
  /** Success/failure message associated with the resource. */
  resourceStatusReason?: string;
  /** User defined description associated with the resource. */
  description?: string;
  /**
   * The content of the Metadata attribute declared for the resource. For more information, see
   * Metadata attribute in the CloudFormation User Guide.
   */
  metadata?: string;
  driftInformation?: StackResourceDriftInformation;
  moduleInfo?: ModuleInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stackResourceDetailSchema: Schema<StackResourceDetail> = s.object<StackResourceDetail>(
  {
    stackName: s.optional(s.string()),
    stackId: s.optional(s.string()),
    logicalResourceId: s.string(),
    physicalResourceId: s.optional(s.string()),
    resourceType: s.string(),
    lastUpdatedTimestamp: s.dateTime(),
    resourceStatus: resourceStatusAwsCloudFormationOperationsApiSchema,
    resourceStatusReason: s.optional(s.string()),
    description: s.optional(s.string()),
    metadata: s.optional(s.string()),
    driftInformation: s.optional(s.lazy(() => stackResourceDriftInformationSchema)),
    moduleInfo: s.optional(s.lazy(() => moduleInfoSchema)),
    _keysMap: {
      stackName: "StackName",
      stackId: "StackId",
      logicalResourceId: "LogicalResourceId",
      physicalResourceId: "PhysicalResourceId",
      resourceType: "ResourceType",
      lastUpdatedTimestamp: "LastUpdatedTimestamp",
      resourceStatus: "ResourceStatus",
      resourceStatusReason: "ResourceStatusReason",
      description: "Description",
      metadata: "Metadata",
      driftInformation: "DriftInformation",
      moduleInfo: "ModuleInfo",
    },
  },
  { additionalProperties: s.json() },
);
