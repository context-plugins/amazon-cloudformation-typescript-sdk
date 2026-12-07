import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { moduleInfoSchema, type ModuleInfo } from "./module-info.js";
import {
  physicalResourceIdContextKeyValuePairSchema,
  type PhysicalResourceIdContextKeyValuePair,
} from "./physical-resource-id-context-key-value-pair.js";
import { propertyDifferenceSchema, type PropertyDifference } from "./property-difference.js";
import {
  stackResourceDriftStatusSchema,
  type StackResourceDriftStatus,
} from "./stack-resource-drift-status.js";

export type StackResourceDrift = {
  /** The ID of the stack. */
  stackId: string;
  /** The logical name of the resource specified in the template. */
  logicalResourceId: string;
  /**
   * The name or unique identifier that corresponds to a physical instance ID of a resource
   * supported by CloudFormation.
   */
  physicalResourceId?: string;
  /**
   * Context information that enables CloudFormation to uniquely identify a resource. CloudFormation
   * uses context key-value pairs in cases where a resource's logical and physical IDs aren't enough
   * to uniquely identify that resource. Each context key-value pair specifies a unique resource
   * that contains the targeted resource.
   */
  physicalResourceIdContext?: PhysicalResourceIdContextKeyValuePair[];
  /** The type of the resource. */
  resourceType: string;
  /**
   * A JSON structure that contains the expected property values of the stack resource, as defined
   * in the stack template and any values specified as template parameters. For resources whose
   * StackResourceDriftStatus is DELETED, this structure will not be present.
   */
  expectedProperties?: string;
  /**
   * A JSON structure that contains the actual property values of the stack resource. For resources
   * whose StackResourceDriftStatus is DELETED, this structure will not be present.
   */
  actualProperties?: string;
  /**
   * A collection of the resource properties whose actual values differ from their expected values.
   * These will be present only for resources whose StackResourceDriftStatus is MODIFIED.
   */
  propertyDifferences?: PropertyDifference[];
  /**
   * Status of the resource's actual configuration compared to its expected configuration. DELETED:
   * The resource differs from its expected template configuration because the resource has been
   * deleted. MODIFIED: One or more resource properties differ from their expected values (as
   * defined in the stack template and any values specified as template parameters). IN_SYNC: The
   * resource's actual configuration matches its expected template configuration. NOT_CHECKED:
   * CloudFormation does not currently return this value. UNKNOWN: CloudFormation could not run
   * drift detection for the resource. See the DriftSta
   */
  stackResourceDriftStatus: StackResourceDriftStatus;
  /** Time at which CloudFormation performed drift detection on the stack resource. */
  timestamp: Date;
  moduleInfo?: ModuleInfo;
  /** The reason for the drift status. */
  driftStatusReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stackResourceDriftSchema: Schema<StackResourceDrift> = s.object<StackResourceDrift>(
  {
    stackId: s.string(),
    logicalResourceId: s.string(),
    physicalResourceId: s.optional(s.string()),
    physicalResourceIdContext: s.optional(s.array(s.lazy(() => physicalResourceIdContextKeyValuePairSchema))),
    resourceType: s.string(),
    expectedProperties: s.optional(s.string()),
    actualProperties: s.optional(s.string()),
    propertyDifferences: s.optional(s.array(s.lazy(() => propertyDifferenceSchema))),
    stackResourceDriftStatus: stackResourceDriftStatusSchema,
    timestamp: s.dateTime(),
    moduleInfo: s.optional(s.lazy(() => moduleInfoSchema)),
    driftStatusReason: s.optional(s.string()),
    _keysMap: {
      stackId: "StackId",
      logicalResourceId: "LogicalResourceId",
      physicalResourceId: "PhysicalResourceId",
      physicalResourceIdContext: "PhysicalResourceIdContext",
      resourceType: "ResourceType",
      expectedProperties: "ExpectedProperties",
      actualProperties: "ActualProperties",
      propertyDifferences: "PropertyDifferences",
      stackResourceDriftStatus: "StackResourceDriftStatus",
      timestamp: "Timestamp",
      moduleInfo: "ModuleInfo",
      driftStatusReason: "DriftStatusReason",
    },
  },
  { additionalProperties: s.json() },
);
