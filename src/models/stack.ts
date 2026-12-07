import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capabilitySchema, type Capability } from "./capability.js";
import { deletionModeSchema, type DeletionMode } from "./deletion-mode.js";
import { deploymentConfigSchema, type DeploymentConfig } from "./deployment-config.js";
import {
  detailedStatusAwsCloudFormationStacksApiSchema,
  type DetailedStatusAwsCloudFormationStacksApi,
} from "./detailed-status-aws-cloud-formation-stacks-api.js";
import { operationEntrySchema, type OperationEntry } from "./operation-entry.js";
import { outputSchema, type Output } from "./output.js";
import { parameterSchema, type Parameter } from "./parameter.js";
import { rollbackConfigurationSchema, type RollbackConfiguration } from "./rollback-configuration.js";
import { stackDriftInformationSchema, type StackDriftInformation } from "./stack-drift-information.js";
import { stackStatusSchema, type StackStatus } from "./stack-status.js";
import { tagSchema, type Tag } from "./tag.js";

export type Stack = {
  /** Unique identifier of the stack. */
  stackId?: string;
  /** The name associated with the stack. */
  stackName: string;
  /** The unique ID of the change set. */
  changeSetId?: string;
  /** A user-defined description associated with the stack. */
  description?: string;
  /** A list of Parameter structures. */
  parameters?: Parameter[];
  /** The time at which the stack was created. */
  creationTime: Date;
  /** The time the stack was deleted. */
  deletionTime?: Date;
  /**
   * The time the stack was last updated. This field will only be returned if the stack has been
   * updated at least once.
   */
  lastUpdatedTime?: Date;
  rollbackConfiguration?: RollbackConfiguration;
  /** Current status of the stack. */
  stackStatus: StackStatus;
  /** Success/failure message associated with the stack status. */
  stackStatusReason?: string;
  /**
   * Boolean to enable or disable rollback on stack creation failures: true: disable rollback.
   * false: enable rollback.
   */
  disableRollback?: boolean;
  deploymentConfig?: DeploymentConfig;
  /** Amazon SNS topic Amazon Resource Names (ARNs) to which stack related events are published. */
  notificationArNs?: string[];
  /** The amount of time within which stack creation should complete. */
  timeoutInMinutes?: number;
  /** The capabilities allowed in the stack. */
  capabilities?: Capability[];
  /** A list of output structures. */
  outputs?: Output[];
  /**
   * The Amazon Resource Name (ARN) of an IAM role that's associated with the stack. During a stack
   * operation, CloudFormation uses this role's credentials to make calls on your behalf.
   */
  roleArn?: string;
  /** A list of Tags that specify information about the stack. */
  tags?: Tag[];
  /**
   * Whether termination protection is enabled for the stack. For nested stacks, termination
   * protection is set on the root stack and can't be changed directly on the nested stack. For more
   * information, see Protect a CloudFormation stack from being deleted in the CloudFormation User
   * Guide.
   */
  enableTerminationProtection?: boolean;
  /**
   * For nested stacks, the stack ID of the direct parent of this stack. For the first level of
   * nested stacks, the root stack is also the parent stack. For more information, see Nested stacks
   * in the CloudFormation User Guide.
   */
  parentId?: string;
  /**
   * For nested stacks, the stack ID of the top-level stack to which the nested stack ultimately
   * belongs. For more information, see Nested stacks in the CloudFormation User Guide.
   */
  rootId?: string;
  driftInformation?: StackDriftInformation;
  /**
   * When set to true, newly created resources are deleted when the operation rolls back. This
   * includes newly created resources marked with a deletion policy of Retain. Default: false
   */
  retainExceptOnCreate?: boolean;
  /**
   * Specifies the deletion mode for the stack. Possible values are: STANDARD - Use the standard
   * behavior. Specifying this value is the same as not specifying this parameter.
   * FORCE_DELETE_STACK - Delete the stack if it's stuck in a DELETE_FAILED state due to resource
   * deletion failure.
   */
  deletionMode?: DeletionMode;
  /**
   * The detailed status of the resource or stack. If CONFIGURATION_COMPLETE is present, the
   * resource or resource configuration phase has completed and the stabilization of the resources
   * is in progress. The StackSets CONFIGURATION_COMPLETE when all of the resources in the stack
   * have reached that event. For more information, see Understand CloudFormation stack creation
   * events in the CloudFormation User Guide.
   */
  detailedStatus?: DetailedStatusAwsCloudFormationStacksApi;
  /** Information about the most recent operations performed on this stack. */
  lastOperations?: OperationEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stackSchema: Schema<Stack> = s.object<Stack>(
  {
    stackId: s.optional(s.string()),
    stackName: s.string(),
    changeSetId: s.optional(s.string()),
    description: s.optional(s.string()),
    parameters: s.optional(s.array(s.lazy(() => parameterSchema))),
    creationTime: s.dateTime(),
    deletionTime: s.optional(s.dateTime()),
    lastUpdatedTime: s.optional(s.dateTime()),
    rollbackConfiguration: s.optional(s.lazy(() => rollbackConfigurationSchema)),
    stackStatus: stackStatusSchema,
    stackStatusReason: s.optional(s.string()),
    disableRollback: s.optional(s.boolean()),
    deploymentConfig: s.optional(s.lazy(() => deploymentConfigSchema)),
    notificationArNs: s.optional(s.array(s.string())),
    timeoutInMinutes: s.optional(s.int()),
    capabilities: s.optional(s.array(s.lazy(() => capabilitySchema))),
    outputs: s.optional(s.array(s.lazy(() => outputSchema))),
    roleArn: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    enableTerminationProtection: s.optional(s.boolean()),
    parentId: s.optional(s.string()),
    rootId: s.optional(s.string()),
    driftInformation: s.optional(s.lazy(() => stackDriftInformationSchema)),
    retainExceptOnCreate: s.optional(s.boolean()),
    deletionMode: s.optional(s.lazy(() => deletionModeSchema)),
    detailedStatus: s.optional(s.lazy(() => detailedStatusAwsCloudFormationStacksApiSchema)),
    lastOperations: s.optional(s.array(s.lazy(() => operationEntrySchema))),
    _keysMap: {
      stackId: "StackId",
      stackName: "StackName",
      changeSetId: "ChangeSetId",
      description: "Description",
      parameters: "Parameters",
      creationTime: "CreationTime",
      deletionTime: "DeletionTime",
      lastUpdatedTime: "LastUpdatedTime",
      rollbackConfiguration: "RollbackConfiguration",
      stackStatus: "StackStatus",
      stackStatusReason: "StackStatusReason",
      disableRollback: "DisableRollback",
      deploymentConfig: "DeploymentConfig",
      notificationArNs: "NotificationARNs",
      timeoutInMinutes: "TimeoutInMinutes",
      capabilities: "Capabilities",
      outputs: "Outputs",
      roleArn: "RoleARN",
      tags: "Tags",
      enableTerminationProtection: "EnableTerminationProtection",
      parentId: "ParentId",
      rootId: "RootId",
      driftInformation: "DriftInformation",
      retainExceptOnCreate: "RetainExceptOnCreate",
      deletionMode: "DeletionMode",
      detailedStatus: "DetailedStatus",
      lastOperations: "LastOperations",
    },
  },
  { additionalProperties: s.json() },
);
