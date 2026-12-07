import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capabilitySchema, type Capability } from "./capability.js";
import { changeSchema, type Change } from "./change.js";
import { deploymentConfigSchema, type DeploymentConfig } from "./deployment-config.js";
import {
  deploymentModeDescribeChangeSetOutputSchema,
  type DeploymentModeDescribeChangeSetOutput,
} from "./deployment-mode-describe-change-set-output.js";
import { executionStatusSchema, type ExecutionStatus } from "./execution-status.js";
import {
  onStackFailureDescribeChangeSetOutputSchema,
  type OnStackFailureDescribeChangeSetOutput,
} from "./on-stack-failure-describe-change-set-output.js";
import { parameterSchema, type Parameter } from "./parameter.js";
import { rollbackConfigurationSchema, type RollbackConfiguration } from "./rollback-configuration.js";
import { stackDriftStatusSchema, type StackDriftStatus } from "./stack-drift-status.js";
import {
  statusDescribeChangeSetOutputSchema,
  type StatusDescribeChangeSetOutput,
} from "./status-describe-change-set-output.js";
import { tagSchema, type Tag } from "./tag.js";

export type DescribeChangeSetOutput = {
  /** The name of the change set. */
  changeSetName?: string;
  /** The Amazon Resource Name (ARN) of the change set. */
  changeSetId?: string;
  /** The Amazon Resource Name (ARN) of the stack that's associated with the change set. */
  stackId?: string;
  /** The name of the stack that's associated with the change set. */
  stackName?: string;
  /** Information about the change set. */
  description?: string;
  /**
   * A list of Parameter structures that describes the input parameters and their values used to
   * create the change set. For more information, see the Parameter data type.
   */
  parameters?: Parameter[];
  /** The start time when the change set was created, in UTC. */
  creationTime?: Date;
  /**
   * If the change set execution status is AVAILABLE, you can execute the change set. If you can't
   * execute the change set, the status indicates why. For example, a change set might be in an
   * UNAVAILABLE state because CloudFormation is still creating it or in an OBSOLETE state because
   * the stack was already updated.
   */
  executionStatus?: ExecutionStatus;
  /** The current status of the change set, such as CREATE_PENDING, CREATE_COMPLETE, or FAILED. */
  status?: StatusDescribeChangeSetOutput;
  /**
   * A description of the change set's status. For example, if your attempt to create a change set
   * failed, CloudFormation shows the error message.
   */
  statusReason?: string;
  /**
   * The drift status of the stack when the change set was created. Valid values: DRIFTED – The
   * stack has drifted from its last deployment. IN_SYNC – The stack is in sync with its last
   * deployment. NOT_CHECKED – CloudFormation doesn’t currently return this value. UNKNOWN – The
   * drift status could not be determined. Only present for drift-aware change sets.
   */
  stackDriftStatus?: StackDriftStatus;
  /**
   * The ARNs of the Amazon SNS topics that will be associated with the stack if you execute the
   * change set.
   */
  notificationArNs?: string[];
  rollbackConfiguration?: RollbackConfiguration;
  /**
   * If you execute the change set, the list of capabilities that were explicitly acknowledged when
   * the change set was created.
   */
  capabilities?: Capability[];
  /** If you execute the change set, the tags that will be associated with the stack. */
  tags?: Tag[];
  /**
   * A list of Change structures that describes the resources CloudFormation changes if you execute
   * the change set.
   */
  changes?: Change[];
  /**
   * If the output exceeds 1 MB, a string that identifies the next page of changes. If there is no
   * additional page, this value is null.
   */
  nextToken?: string;
  /** Verifies if IncludeNestedStacks is set to True. */
  includeNestedStacks?: boolean;
  /**
   * Specifies the change set ID of the parent change set in the current nested change set
   * hierarchy.
   */
  parentChangeSetId?: string;
  /**
   * Specifies the change set ID of the root change set in the current nested change set hierarchy.
   */
  rootChangeSetId?: string;
  /**
   * Determines what action will be taken if stack creation fails. When this parameter is specified,
   * the DisableRollback parameter to the ExecuteChangeSet API operation must not be specified. This
   * must be one of these values: DELETE - Deletes the change set if the stack creation fails. This
   * is only valid when the ChangeSetType parameter is set to CREATE. If the deletion of the stack
   * fails, the status of the stack is DELETE_FAILED. DO_NOTHING - if the stack creation fails, do
   * nothing. This is equivalent to specifying true for the DisableRollback parameter to the
   * ExecuteChangeSet API operation. ROLLB
   */
  onStackFailure?: OnStackFailureDescribeChangeSetOutput;
  /**
   * Indicates if the change set imports resources that already exist. This parameter can only
   * import resources that have custom names in templates. To import resources that do not accept
   * custom names, such as EC2 instances, use the resource import feature instead.
   */
  importExistingResources?: boolean;
  /**
   * The deployment mode specified when the change set was created. Valid value is REVERT_DRIFT.
   * Only present for drift-aware change sets.
   */
  deploymentMode?: DeploymentModeDescribeChangeSetOutput;
  deploymentConfig?: DeploymentConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeChangeSetOutputSchema: Schema<DescribeChangeSetOutput> =
  s.object<DescribeChangeSetOutput>(
    {
      changeSetName: s.optional(s.string()),
      changeSetId: s.optional(s.string()),
      stackId: s.optional(s.string()),
      stackName: s.optional(s.string()),
      description: s.optional(s.string()),
      parameters: s.optional(s.array(s.lazy(() => parameterSchema))),
      creationTime: s.optional(s.dateTime()),
      executionStatus: s.optional(s.lazy(() => executionStatusSchema)),
      status: s.optional(s.lazy(() => statusDescribeChangeSetOutputSchema)),
      statusReason: s.optional(s.string()),
      stackDriftStatus: s.optional(s.lazy(() => stackDriftStatusSchema)),
      notificationArNs: s.optional(s.array(s.string())),
      rollbackConfiguration: s.optional(s.lazy(() => rollbackConfigurationSchema)),
      capabilities: s.optional(s.array(s.lazy(() => capabilitySchema))),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      changes: s.optional(s.array(s.lazy(() => changeSchema))),
      nextToken: s.optional(s.string()),
      includeNestedStacks: s.optional(s.boolean()),
      parentChangeSetId: s.optional(s.string()),
      rootChangeSetId: s.optional(s.string()),
      onStackFailure: s.optional(s.lazy(() => onStackFailureDescribeChangeSetOutputSchema)),
      importExistingResources: s.optional(s.boolean()),
      deploymentMode: s.optional(s.lazy(() => deploymentModeDescribeChangeSetOutputSchema)),
      deploymentConfig: s.optional(s.lazy(() => deploymentConfigSchema)),
      _keysMap: {
        changeSetName: "ChangeSetName",
        changeSetId: "ChangeSetId",
        stackId: "StackId",
        stackName: "StackName",
        description: "Description",
        parameters: "Parameters",
        creationTime: "CreationTime",
        executionStatus: "ExecutionStatus",
        status: "Status",
        statusReason: "StatusReason",
        stackDriftStatus: "StackDriftStatus",
        notificationArNs: "NotificationARNs",
        rollbackConfiguration: "RollbackConfiguration",
        capabilities: "Capabilities",
        tags: "Tags",
        changes: "Changes",
        nextToken: "NextToken",
        includeNestedStacks: "IncludeNestedStacks",
        parentChangeSetId: "ParentChangeSetId",
        rootChangeSetId: "RootChangeSetId",
        onStackFailure: "OnStackFailure",
        importExistingResources: "ImportExistingResources",
        deploymentMode: "DeploymentMode",
        deploymentConfig: "DeploymentConfig",
      },
    },
    { additionalProperties: s.json() },
  );
