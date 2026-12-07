import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deploymentConfigSchema, type DeploymentConfig } from "./deployment-config.js";

export type ActionRollbackStackRequest = {
  /** @default "RollbackStack" */
  action?: "RollbackStack";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The name that's associated with the stack. */
  stackName: string;
  /**
   * The Amazon Resource Name (ARN) of an IAM role that CloudFormation assumes to rollback the
   * stack.
   */
  roleArn?: string;
  /** A unique identifier for this RollbackStack request. */
  clientRequestToken?: string;
  /**
   * When set to true, newly created resources are deleted when the operation rolls back. This
   * includes newly created resources marked with a deletion policy of Retain. Default: false
   */
  retainExceptOnCreate?: boolean;
  deploymentConfig?: DeploymentConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRollbackStackRequestSchema: Schema<ActionRollbackStackRequest> =
  s.object<ActionRollbackStackRequest>(
    {
      action: s.defaulted(s.literal("RollbackStack"), "RollbackStack"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackName: s.string(),
      roleArn: s.optional(s.string()),
      clientRequestToken: s.optional(s.string()),
      retainExceptOnCreate: s.optional(s.boolean()),
      deploymentConfig: s.optional(s.lazy(() => deploymentConfigSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackName: "StackName",
        roleArn: "RoleARN",
        clientRequestToken: "ClientRequestToken",
        retainExceptOnCreate: "RetainExceptOnCreate",
        deploymentConfig: "DeploymentConfig",
      },
    },
    { additionalProperties: s.json() },
  );
