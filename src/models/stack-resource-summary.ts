import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { moduleInfoSchema, type ModuleInfo } from "./module-info.js";
import {
  resourceStatusAwsCloudFormationOperationsApiSchema,
  type ResourceStatusAwsCloudFormationOperationsApi,
} from "./resource-status-aws-cloud-formation-operations-api.js";
import {
  stackResourceDriftInformationSummarySchema,
  type StackResourceDriftInformationSummary,
} from "./stack-resource-drift-information-summary.js";

export type StackResourceSummary = {
  /** The logical name of the resource specified in the template. */
  logicalResourceId: string;
  /** The name or unique identifier that corresponds to a physical instance ID of the resource. */
  physicalResourceId?: string;
  /**
   * Type of resource. (For more information, see Amazon Web Services resource and property types
   * reference in the CloudFormation User Guide.)
   */
  resourceType: string;
  /** Time the status was updated. */
  lastUpdatedTimestamp: Date;
  /** Current status of the resource. */
  resourceStatus: ResourceStatusAwsCloudFormationOperationsApi;
  /** Success/failure message associated with the resource. */
  resourceStatusReason?: string;
  driftInformation?: StackResourceDriftInformationSummary;
  moduleInfo?: ModuleInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stackResourceSummarySchema: Schema<StackResourceSummary> = s.object<StackResourceSummary>(
  {
    logicalResourceId: s.string(),
    physicalResourceId: s.optional(s.string()),
    resourceType: s.string(),
    lastUpdatedTimestamp: s.dateTime(),
    resourceStatus: resourceStatusAwsCloudFormationOperationsApiSchema,
    resourceStatusReason: s.optional(s.string()),
    driftInformation: s.optional(s.lazy(() => stackResourceDriftInformationSummarySchema)),
    moduleInfo: s.optional(s.lazy(() => moduleInfoSchema)),
    _keysMap: {
      logicalResourceId: "LogicalResourceId",
      physicalResourceId: "PhysicalResourceId",
      resourceType: "ResourceType",
      lastUpdatedTimestamp: "LastUpdatedTimestamp",
      resourceStatus: "ResourceStatus",
      resourceStatusReason: "ResourceStatusReason",
      driftInformation: "DriftInformation",
      moduleInfo: "ModuleInfo",
    },
  },
  { additionalProperties: s.json() },
);
