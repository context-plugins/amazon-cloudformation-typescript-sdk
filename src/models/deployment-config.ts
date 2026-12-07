import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modeSchema, type Mode } from "./mode.js";

export type DeploymentConfig = {
  /**
   * Specifies the deployment mode for the stack operation. Possible values are: STANDARD - Use the
   * standard deployment behavior, ensuring resources are ready to serve traffic before completing
   * the operation. This is the default. You do not need to specify this value explicitly. EXPRESS -
   * Complete the stack operation when resource configuration is applied, without waiting for
   * resources to become ready to serve traffic. Resources continue becoming ready in the
   * background.
   */
  mode?: Mode;
  /**
   * Specifies whether to disable rollback of the stack if the stack operation fails. Default: false
   */
  disableRollback?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deploymentConfigSchema: Schema<DeploymentConfig> = s.object<DeploymentConfig>(
  {
    mode: s.optional(s.lazy(() => modeSchema)),
    disableRollback: s.optional(s.boolean()),
    _keysMap: {
      mode: "Mode",
      disableRollback: "DisableRollback",
    },
  },
  { additionalProperties: s.json() },
);
