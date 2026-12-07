import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AutoDeployment = {
  /**
   * If set to true, StackSets automatically deploys additional stack instances to Organizations
   * accounts that are added to a target organization or organizational unit (OU) in the specified
   * Regions. If an account is removed from a target organization or OU, StackSets deletes stack
   * instances from the account in the specified Regions.
   */
  enabled?: boolean;
  /**
   * If set to true, stack resources are retained when an account is removed from a target
   * organization or OU. If set to false, stack resources are deleted. Specify only if Enabled is
   * set to True.
   */
  retainStacksOnAccountRemoval?: boolean;
  /**
   * A list of StackSet ARNs that this StackSet depends on for auto-deployment operations. When
   * auto-deployment is triggered, operations will be sequenced to ensure all dependencies complete
   * successfully before this StackSet's operation begins.
   */
  dependsOn?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const autoDeploymentSchema: Schema<AutoDeployment> = s.object<AutoDeployment>(
  {
    enabled: s.optional(s.boolean()),
    retainStacksOnAccountRemoval: s.optional(s.boolean()),
    dependsOn: s.optional(s.array(s.string())),
    _keysMap: {
      enabled: "Enabled",
      retainStacksOnAccountRemoval: "RetainStacksOnAccountRemoval",
      dependsOn: "DependsOn",
    },
  },
  { additionalProperties: s.json() },
);
