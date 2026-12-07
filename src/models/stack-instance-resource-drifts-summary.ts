import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  physicalResourceIdContextKeyValuePairSchema,
  type PhysicalResourceIdContextKeyValuePair,
} from "./physical-resource-id-context-key-value-pair.js";
import { propertyDifferenceSchema, type PropertyDifference } from "./property-difference.js";
import {
  stackResourceDriftStatusStackInstanceResourceDriftsSummarySchema,
  type StackResourceDriftStatusStackInstanceResourceDriftsSummary,
} from "./stack-resource-drift-status-stack-instance-resource-drifts-summary.js";

export type StackInstanceResourceDriftsSummary = {
  /** The ID of the stack instance. */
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
  /**
   * Type of resource. For more information, see Amazon Web Services resource and property types
   * reference in the CloudFormation User Guide.
   */
  resourceType: string;
  /**
   * Status of the actual configuration of the resource compared to its expected configuration.
   * These will be present only for resources whose StackInstanceResourceDriftStatus is MODIFIED.
   */
  propertyDifferences?: PropertyDifference[];
  /**
   * The drift status of the resource in a stack instance. DELETED: The resource differs from its
   * expected template configuration in that the resource has been deleted. MODIFIED: One or more
   * resource properties differ from their expected template values. IN_SYNC: The resource's actual
   * configuration matches its expected template configuration. NOT_CHECKED: CloudFormation doesn't
   * currently return this value.
   */
  stackResourceDriftStatus: StackResourceDriftStatusStackInstanceResourceDriftsSummary;
  /** Time at which the stack instance drift detection operation was initiated. */
  timestamp: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stackInstanceResourceDriftsSummarySchema: Schema<StackInstanceResourceDriftsSummary> =
  s.object<StackInstanceResourceDriftsSummary>(
    {
      stackId: s.string(),
      logicalResourceId: s.string(),
      physicalResourceId: s.optional(s.string()),
      physicalResourceIdContext: s.optional(
        s.array(s.lazy(() => physicalResourceIdContextKeyValuePairSchema)),
      ),
      resourceType: s.string(),
      propertyDifferences: s.optional(s.array(s.lazy(() => propertyDifferenceSchema))),
      stackResourceDriftStatus: stackResourceDriftStatusStackInstanceResourceDriftsSummarySchema,
      timestamp: s.dateTime(),
      _keysMap: {
        stackId: "StackId",
        logicalResourceId: "LogicalResourceId",
        physicalResourceId: "PhysicalResourceId",
        physicalResourceIdContext: "PhysicalResourceIdContext",
        resourceType: "ResourceType",
        propertyDifferences: "PropertyDifferences",
        stackResourceDriftStatus: "StackResourceDriftStatus",
        timestamp: "Timestamp",
      },
    },
    { additionalProperties: s.json() },
  );
