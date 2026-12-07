import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { driftStatusSchema, type DriftStatus } from "./drift-status.js";
import { parameterSchema, type Parameter } from "./parameter.js";
import {
  stackInstanceComprehensiveStatusSchema,
  type StackInstanceComprehensiveStatus,
} from "./stack-instance-comprehensive-status.js";
import {
  statusAwsCloudFormationStackInstanceApiSchema,
  type StatusAwsCloudFormationStackInstanceApi,
} from "./status-aws-cloud-formation-stack-instance-api.js";

export type StackInstance = {
  /** The name or unique ID of the StackSet that the stack instance is associated with. */
  stackSetId?: string;
  /** The name of the Amazon Web Services Region that the stack instance is associated with. */
  region?: string;
  /**
   * [Self-managed permissions] The name of the Amazon Web Services account that the stack instance
   * is associated with.
   */
  account?: string;
  /** The ID of the stack instance. */
  stackId?: string;
  /**
   * A list of parameters from the StackSet template whose values have been overridden in this stack
   * instance.
   */
  parameterOverrides?: Parameter[];
  /**
   * The status of the stack instance, in terms of its synchronization with its associated stack
   * set. INOPERABLE: A DeleteStackInstances operation has failed and left the stack in an unstable
   * state. Stacks in this state are excluded from further UpdateStackSet operations. You might need
   * to perform a DeleteStackInstances operation, with RetainStacks set to true, to delete the stack
   * instance, and then delete the stack manually. INOPERABLE can be returned here when the cause is
   * a failed import. If it's due to a failed import, the operation can be retried once the failures
   * are fixed. To see if this is
   */
  status?: StatusAwsCloudFormationStackInstanceApi;
  stackInstanceStatus?: StackInstanceComprehensiveStatus;
  /** The explanation for the specific status code that's assigned to this stack instance. */
  statusReason?: string;
  /**
   * [Service-managed permissions] The organization root ID or organizational unit (OU) IDs that you
   * specified for DeploymentTargets.
   */
  organizationalUnitId?: string;
  /**
   * Status of the stack instance's actual configuration compared to the expected template and
   * parameter configuration of the StackSet it belongs to. DRIFTED: The stack differs from the
   * expected template and parameter configuration of the StackSet it belongs to. A stack instance
   * is considered to have drifted if one or more of the resources in the associated stack have
   * drifted. NOT_CHECKED: CloudFormation hasn't checked if the stack instance differs from its
   * expected StackSet configuration. IN_SYNC: The stack instance's actual configuration matches its
   * expected StackSset configuration. UNKNOWN: This
   */
  driftStatus?: DriftStatus;
  /**
   * Most recent time when CloudFormation performed a drift detection operation on the stack
   * instance. This value will be NULL for any stack instance that drift detection hasn't yet been
   * performed on.
   */
  lastDriftCheckTimestamp?: Date;
  /** The last unique ID of a StackSet operation performed on a stack instance. */
  lastOperationId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stackInstanceSchema: Schema<StackInstance> = s.object<StackInstance>(
  {
    stackSetId: s.optional(s.string()),
    region: s.optional(s.string()),
    account: s.optional(s.string()),
    stackId: s.optional(s.string()),
    parameterOverrides: s.optional(s.array(s.lazy(() => parameterSchema))),
    status: s.optional(s.lazy(() => statusAwsCloudFormationStackInstanceApiSchema)),
    stackInstanceStatus: s.optional(s.lazy(() => stackInstanceComprehensiveStatusSchema)),
    statusReason: s.optional(s.string()),
    organizationalUnitId: s.optional(s.string()),
    driftStatus: s.optional(s.lazy(() => driftStatusSchema)),
    lastDriftCheckTimestamp: s.optional(s.dateTime()),
    lastOperationId: s.optional(s.string()),
    _keysMap: {
      stackSetId: "StackSetId",
      region: "Region",
      account: "Account",
      stackId: "StackId",
      parameterOverrides: "ParameterOverrides",
      status: "Status",
      stackInstanceStatus: "StackInstanceStatus",
      statusReason: "StatusReason",
      organizationalUnitId: "OrganizationalUnitId",
      driftStatus: "DriftStatus",
      lastDriftCheckTimestamp: "LastDriftCheckTimestamp",
      lastOperationId: "LastOperationId",
    },
  },
  { additionalProperties: s.json() },
);
