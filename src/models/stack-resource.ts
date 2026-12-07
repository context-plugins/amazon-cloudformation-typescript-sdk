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

export type StackResource = {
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
  timestamp: Date;
  /** Current status of the resource. */
  resourceStatus: ResourceStatusAwsCloudFormationOperationsApi;
  /** Success/failure message associated with the resource. */
  resourceStatusReason?: string;
  /** User defined description associated with the resource. */
  description?: string;
  driftInformation?: StackResourceDriftInformation;
  moduleInfo?: ModuleInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stackResourceSchema: Schema<StackResource> = s.object<StackResource>(
  {
    stackName: s.optional(s.string()),
    stackId: s.optional(s.string()),
    logicalResourceId: s.string(),
    physicalResourceId: s.optional(s.string()),
    resourceType: s.string(),
    timestamp: s.dateTime(),
    resourceStatus: resourceStatusAwsCloudFormationOperationsApiSchema,
    resourceStatusReason: s.optional(s.string()),
    description: s.optional(s.string()),
    driftInformation: s.optional(s.lazy(() => stackResourceDriftInformationSchema)),
    moduleInfo: s.optional(s.lazy(() => moduleInfoSchema)),
    _keysMap: {
      stackName: "StackName",
      stackId: "StackId",
      logicalResourceId: "LogicalResourceId",
      physicalResourceId: "PhysicalResourceId",
      resourceType: "ResourceType",
      timestamp: "Timestamp",
      resourceStatus: "ResourceStatus",
      resourceStatusReason: "ResourceStatusReason",
      description: "Description",
      driftInformation: "DriftInformation",
      moduleInfo: "ModuleInfo",
    },
  },
  { additionalProperties: s.json() },
);
