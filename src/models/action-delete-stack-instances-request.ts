import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { callAsVariantLzhhnhSchema, type CallAsVariantLzhhnh } from "./call-as-variant-lzhhnh.js";
import { deploymentTargetsSchema, type DeploymentTargets } from "./deployment-targets.js";
import {
  stackSetOperationPreferencesSchema,
  type StackSetOperationPreferences,
} from "./stack-set-operation-preferences.js";

export type ActionDeleteStackInstancesRequest = {
  /** @default "DeleteStackInstances" */
  action?: "DeleteStackInstances";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The name or unique ID of the StackSet that you want to delete stack instances for. */
  stackSetName: string;
  /**
   * [Self-managed permissions] The account IDs of the Amazon Web Services accounts that you want to
   * delete stack instances for. You can specify Accounts or DeploymentTargets, but not both.
   */
  accounts?: string[];
  deploymentTargets?: DeploymentTargets;
  /** The Amazon Web Services Regions where you want to delete StackSet instances. */
  regions: string[];
  operationPreferences?: StackSetOperationPreferences;
  /**
   * Removes the stack instances from the specified StackSet, but doesn't delete the stacks. You
   * can't reassociate a retained stack or add an existing, saved stack to a new stack set. For more
   * information, see StackSet operation options.
   */
  retainStacks: boolean;
  /**
   * The unique identifier for this StackSet operation. If you don't specify an operation ID, the
   * SDK generates one automatically. The operation ID also functions as an idempotency token, to
   * ensure that CloudFormation performs the StackSet operation only once, even if you retry the
   * request multiple times. You can retry StackSet operation requests to ensure that CloudFormation
   * successfully received them. Repeating this StackSet operation with a new operation ID retries
   * all stack instances whose status is OUTDATED.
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

export const actionDeleteStackInstancesRequestSchema: Schema<ActionDeleteStackInstancesRequest> =
  s.object<ActionDeleteStackInstancesRequest>(
    {
      action: s.defaulted(s.literal("DeleteStackInstances"), "DeleteStackInstances"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackSetName: s.string(),
      accounts: s.optional(s.array(s.string())),
      deploymentTargets: s.optional(s.lazy(() => deploymentTargetsSchema)),
      regions: s.array(s.string()),
      operationPreferences: s.optional(s.lazy(() => stackSetOperationPreferencesSchema)),
      retainStacks: s.boolean(),
      operationId: s.optional(s.string()),
      callAs: s.optional(s.lazy(() => callAsVariantLzhhnhSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackSetName: "StackSetName",
        accounts: "Accounts",
        deploymentTargets: "DeploymentTargets",
        regions: "Regions",
        operationPreferences: "OperationPreferences",
        retainStacks: "RetainStacks",
        operationId: "OperationId",
        callAs: "CallAs",
      },
    },
    { additionalProperties: s.json() },
  );
