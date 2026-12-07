import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deploymentConfigSchema, type DeploymentConfig } from "./deployment-config.js";

export type RollbackStackInput = {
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

export const rollbackStackInputSchema: Schema<RollbackStackInput> = s.object<RollbackStackInput>(
  {
    stackName: s.string(),
    roleArn: s.optional(s.string()),
    clientRequestToken: s.optional(s.string()),
    retainExceptOnCreate: s.optional(s.boolean()),
    deploymentConfig: s.optional(s.lazy(() => deploymentConfigSchema)),
    _keysMap: {
      stackName: "StackName",
      roleArn: "RoleARN",
      clientRequestToken: "ClientRequestToken",
      retainExceptOnCreate: "RetainExceptOnCreate",
      deploymentConfig: "DeploymentConfig",
    },
  },
  { additionalProperties: s.json() },
);
