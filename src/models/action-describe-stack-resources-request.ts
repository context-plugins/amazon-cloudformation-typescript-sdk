import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeStackResourcesRequest = {
  /** @default "DescribeStackResources" */
  action?: "DescribeStackResources";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The name or the unique stack ID that is associated with the stack, which aren't always
   * interchangeable: Running stacks: You can specify either the stack's name or its unique stack
   * ID. Deleted stacks: You must specify the unique stack ID. Required: Conditional. If you don't
   * specify StackName, you must specify PhysicalResourceId.
   */
  stackName?: string;
  /** The logical name of the resource as specified in the template. */
  logicalResourceId?: string;
  /**
   * The name or unique identifier that corresponds to a physical instance ID of a resource
   * supported by CloudFormation. For example, for an Amazon Elastic Compute Cloud (EC2) instance,
   * PhysicalResourceId corresponds to the InstanceId. You can pass the EC2 InstanceId to
   * DescribeStackResources to find which stack the instance belongs to and what other resources are
   * part of the stack. Required: Conditional. If you don't specify PhysicalResourceId, you must
   * specify StackName.
   */
  physicalResourceId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeStackResourcesRequestSchema: Schema<ActionDescribeStackResourcesRequest> =
  s.object<ActionDescribeStackResourcesRequest>(
    {
      action: s.defaulted(s.literal("DescribeStackResources"), "DescribeStackResources"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackName: s.optional(s.string()),
      logicalResourceId: s.optional(s.string()),
      physicalResourceId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackName: "StackName",
        logicalResourceId: "LogicalResourceId",
        physicalResourceId: "PhysicalResourceId",
      },
    },
    { additionalProperties: s.json() },
  );
