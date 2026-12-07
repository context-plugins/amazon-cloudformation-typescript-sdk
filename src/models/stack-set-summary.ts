import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoDeploymentSchema, type AutoDeployment } from "./auto-deployment.js";
import {
  driftStatusStackSetSummarySchema,
  type DriftStatusStackSetSummary,
} from "./drift-status-stack-set-summary.js";
import { managedExecutionSchema, type ManagedExecution } from "./managed-execution.js";
import {
  permissionModelVariantItcvzhSchema,
  type PermissionModelVariantItcvzh,
} from "./permission-model-variant-itcvzh.js";
import {
  statusAwsCloudFormationStackSetApiSchema,
  type StatusAwsCloudFormationStackSetApi,
} from "./status-aws-cloud-formation-stack-set-api.js";

export type StackSetSummary = {
  /** The name of the StackSet. */
  stackSetName?: string;
  /** The ID of the StackSet. */
  stackSetId?: string;
  /** A description of the StackSet that you specify when the StackSet is created or updated. */
  description?: string;
  /** The status of the StackSet. */
  status?: StatusAwsCloudFormationStackSetApi;
  autoDeployment?: AutoDeployment;
  /**
   * Describes how the IAM roles required for StackSet operations are created. With self-managed
   * permissions, you must create the administrator and execution roles required to deploy to target
   * accounts. For more information, see Grant self-managed permissions. With service-managed
   * permissions, StackSets automatically creates the IAM roles required to deploy to accounts
   * managed by Organizations. For more information, see Activate trusted access for StackSets with
   * Organizations.
   */
  permissionModel?: PermissionModelVariantItcvzh;
  /**
   * Status of the StackSet's actual configuration compared to its expected template and parameter
   * configuration. DRIFTED: One or more of the stack instances belonging to the StackSet differs
   * from the expected template and parameter configuration. A stack instance is considered to have
   * drifted if one or more of the resources in the associated stack have drifted. NOT_CHECKED:
   * CloudFormation hasn't checked the StackSet for drift. IN_SYNC: All the stack instances
   * belonging to the StackSet match the expected template and parameter configuration. UNKNOWN:
   * This value is reserved for future use.
   */
  driftStatus?: DriftStatusStackSetSummary;
  /**
   * Most recent time when CloudFormation performed a drift detection operation on the StackSet.
   * This value will be NULL for any StackSet that drift detection hasn't yet been performed on.
   */
  lastDriftCheckTimestamp?: Date;
  managedExecution?: ManagedExecution;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stackSetSummarySchema: Schema<StackSetSummary> = s.object<StackSetSummary>(
  {
    stackSetName: s.optional(s.string()),
    stackSetId: s.optional(s.string()),
    description: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAwsCloudFormationStackSetApiSchema)),
    autoDeployment: s.optional(s.lazy(() => autoDeploymentSchema)),
    permissionModel: s.optional(s.lazy(() => permissionModelVariantItcvzhSchema)),
    driftStatus: s.optional(s.lazy(() => driftStatusStackSetSummarySchema)),
    lastDriftCheckTimestamp: s.optional(s.dateTime()),
    managedExecution: s.optional(s.lazy(() => managedExecutionSchema)),
    _keysMap: {
      stackSetName: "StackSetName",
      stackSetId: "StackSetId",
      description: "Description",
      status: "Status",
      autoDeployment: "AutoDeployment",
      permissionModel: "PermissionModel",
      driftStatus: "DriftStatus",
      lastDriftCheckTimestamp: "LastDriftCheckTimestamp",
      managedExecution: "ManagedExecution",
    },
  },
  { additionalProperties: s.json() },
);
