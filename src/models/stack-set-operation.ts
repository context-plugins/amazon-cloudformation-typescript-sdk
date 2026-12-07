import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionAwsCloudFormationStackSetOperationApiSchema,
  type ActionAwsCloudFormationStackSetOperationApi,
} from "./action-aws-cloud-formation-stack-set-operation-api.js";
import { deploymentTargetsSchema, type DeploymentTargets } from "./deployment-targets.js";
import {
  stackSetDriftDetectionDetailsSchema,
  type StackSetDriftDetectionDetails,
} from "./stack-set-drift-detection-details.js";
import {
  stackSetOperationPreferencesSchema,
  type StackSetOperationPreferences,
} from "./stack-set-operation-preferences.js";
import {
  stackSetOperationStatusDetailsSchema,
  type StackSetOperationStatusDetails,
} from "./stack-set-operation-status-details.js";
import {
  statusAwsCloudFormationStackSetOperationApiSchema,
  type StatusAwsCloudFormationStackSetOperationApi,
} from "./status-aws-cloud-formation-stack-set-operation-api.js";

export type StackSetOperation = {
  /** The unique ID of a StackSet operation. */
  operationId?: string;
  /** The ID of the StackSet. */
  stackSetId?: string;
  /**
   * The type of StackSet operation: CREATE, UPDATE, or DELETE. Create and delete operations affect
   * only the specified stack instances that are associated with the specified StackSet. Update
   * operations affect both the StackSet itself, in addition to all associated stack instances.
   */
  action?: ActionAwsCloudFormationStackSetOperationApi;
  /**
   * The status of the operation. FAILED: The operation exceeded the specified failure tolerance.
   * The failure tolerance value that you've set for an operation is applied for each Region during
   * stack create and update operations. If the number of failed stacks within a Region exceeds the
   * failure tolerance, the status of the operation in the Region is set to FAILED. This in turn
   * sets the status of the operation as a whole to FAILED, and CloudFormation cancels the operation
   * in any remaining Regions. QUEUED: [Service-managed permissions] For automatic deployments that
   * require a sequence of operations,
   */
  status?: StatusAwsCloudFormationStackSetOperationApi;
  operationPreferences?: StackSetOperationPreferences;
  /**
   * For StackSet operations of action type DELETE, specifies whether to remove the stack instances
   * from the specified StackSet, but doesn't delete the stacks. You can't re-associate a retained
   * stack, or add an existing, saved stack to a new StackSet.
   */
  retainStacks?: boolean;
  /**
   * The Amazon Resource Name (ARN) of the IAM role used to perform this StackSet operation. Use
   * customized administrator roles to control which users or groups can manage specific StackSets
   * within the same administrator account. For more information, see Grant self-managed permissions
   * in the CloudFormation User Guide.
   */
  administrationRoleArn?: string;
  /**
   * The name of the IAM execution role used to create or update the StackSet. Use customized
   * execution roles to control which stack resources users and groups can include in their
   * StackSets.
   */
  executionRoleName?: string;
  /**
   * The time at which the operation was initiated. Note that the creation times for the stack set
   * operation might differ from the creation time of the individual stacks themselves. This is
   * because CloudFormation needs to perform preparatory work for the operation, such as dispatching
   * the work to the requested Regions, before actually creating the first stacks.
   */
  creationTimestamp?: Date;
  /**
   * The time at which the StackSet operation ended, across all accounts and Regions specified. Note
   * that this doesn't necessarily mean that the StackSet operation was successful, or even
   * attempted, in each account or Region.
   */
  endTimestamp?: Date;
  deploymentTargets?: DeploymentTargets;
  stackSetDriftDetectionDetails?: StackSetDriftDetectionDetails;
  /** The status of the operation in details. */
  statusReason?: string;
  statusDetails?: StackSetOperationStatusDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stackSetOperationSchema: Schema<StackSetOperation> = s.object<StackSetOperation>(
  {
    operationId: s.optional(s.string()),
    stackSetId: s.optional(s.string()),
    action: s.optional(s.lazy(() => actionAwsCloudFormationStackSetOperationApiSchema)),
    status: s.optional(s.lazy(() => statusAwsCloudFormationStackSetOperationApiSchema)),
    operationPreferences: s.optional(s.lazy(() => stackSetOperationPreferencesSchema)),
    retainStacks: s.optional(s.boolean()),
    administrationRoleArn: s.optional(s.string()),
    executionRoleName: s.optional(s.string()),
    creationTimestamp: s.optional(s.dateTime()),
    endTimestamp: s.optional(s.dateTime()),
    deploymentTargets: s.optional(s.lazy(() => deploymentTargetsSchema)),
    stackSetDriftDetectionDetails: s.optional(s.lazy(() => stackSetDriftDetectionDetailsSchema)),
    statusReason: s.optional(s.string()),
    statusDetails: s.optional(s.lazy(() => stackSetOperationStatusDetailsSchema)),
    _keysMap: {
      operationId: "OperationId",
      stackSetId: "StackSetId",
      action: "Action",
      status: "Status",
      operationPreferences: "OperationPreferences",
      retainStacks: "RetainStacks",
      administrationRoleArn: "AdministrationRoleARN",
      executionRoleName: "ExecutionRoleName",
      creationTimestamp: "CreationTimestamp",
      endTimestamp: "EndTimestamp",
      deploymentTargets: "DeploymentTargets",
      stackSetDriftDetectionDetails: "StackSetDriftDetectionDetails",
      statusReason: "StatusReason",
      statusDetails: "StatusDetails",
    },
  },
  { additionalProperties: s.json() },
);
