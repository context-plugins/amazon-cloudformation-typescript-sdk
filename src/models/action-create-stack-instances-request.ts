import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { callAsVariantLzhhnhSchema, type CallAsVariantLzhhnh } from "./call-as-variant-lzhhnh.js";
import { deploymentTargetsSchema, type DeploymentTargets } from "./deployment-targets.js";
import { parameterSchema, type Parameter } from "./parameter.js";
import {
  stackSetOperationPreferencesSchema,
  type StackSetOperationPreferences,
} from "./stack-set-operation-preferences.js";

export type ActionCreateStackInstancesRequest = {
  /** @default "CreateStackInstances" */
  action?: "CreateStackInstances";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The name or unique ID of the StackSet that you want to create stack instances from. */
  stackSetName: string;
  /**
   * [Self-managed permissions] The account IDs of one or more Amazon Web Services accounts that you
   * want to create stack instances in the specified Region(s) for. You can specify Accounts or
   * DeploymentTargets, but not both.
   */
  accounts?: string[];
  deploymentTargets?: DeploymentTargets;
  /**
   * The names of one or more Amazon Web Services Regions where you want to create stack instances
   * using the specified Amazon Web Services accounts.
   */
  regions: string[];
  /**
   * A list of StackSet parameters whose values you want to override in the selected stack
   * instances. Any overridden parameter values will be applied to all stack instances in the
   * specified accounts and Amazon Web Services Regions. When specifying parameters and their
   * values, be aware of how CloudFormation sets parameter values during stack instance operations:
   * To override the current value for a parameter, include the parameter and specify its value. To
   * leave an overridden parameter set to its present value, include the parameter and specify
   * UsePreviousValue as true. (You can't specify both a valu
   */
  parameterOverrides?: Parameter[];
  operationPreferences?: StackSetOperationPreferences;
  /**
   * The unique identifier for this StackSet operation. The operation ID also functions as an
   * idempotency token, to ensure that CloudFormation performs the StackSet operation only once,
   * even if you retry the request multiple times. You might retry StackSet operation requests to
   * ensure that CloudFormation successfully received them. If you don't specify an operation ID,
   * the SDK generates one automatically. Repeating this StackSet operation with a new operation ID
   * retries all stack instances whose status is OUTDATED.
   */
  operationId?: string;
  /**
   * [Service-managed permissions] Specifies whether you are acting as an account administrator in
   * the organization's management account or as a delegated administrator in a member account. By
   * default, SELF is specified. Use SELF for StackSets with self-managed permissions. If you are
   * signed in to the management account, specify SELF. If you are signed in to a delegated
   * administrator account, specify DELEGATED_ADMIN. Your Amazon Web Services account must be
   * registered as a delegated administrator in the management account. For more information, see
   * Register a delegated administrator in the CloudFor
   */
  callAs?: CallAsVariantLzhhnh;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateStackInstancesRequestSchema: Schema<ActionCreateStackInstancesRequest> =
  s.object<ActionCreateStackInstancesRequest>(
    {
      action: s.defaulted(s.literal("CreateStackInstances"), "CreateStackInstances"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackSetName: s.string(),
      accounts: s.optional(s.array(s.string())),
      deploymentTargets: s.optional(s.lazy(() => deploymentTargetsSchema)),
      regions: s.array(s.string()),
      parameterOverrides: s.optional(s.array(s.lazy(() => parameterSchema))),
      operationPreferences: s.optional(s.lazy(() => stackSetOperationPreferencesSchema)),
      operationId: s.optional(s.string()),
      callAs: s.optional(s.lazy(() => callAsVariantLzhhnhSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackSetName: "StackSetName",
        accounts: "Accounts",
        deploymentTargets: "DeploymentTargets",
        regions: "Regions",
        parameterOverrides: "ParameterOverrides",
        operationPreferences: "OperationPreferences",
        operationId: "OperationId",
        callAs: "CallAs",
      },
    },
    { additionalProperties: s.json() },
  );
