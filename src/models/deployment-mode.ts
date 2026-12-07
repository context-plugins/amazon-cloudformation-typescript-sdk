import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines how CloudFormation handles configuration drift during deployment. REVERT_DRIFT –
 * Creates a drift-aware change set that brings actual resource states in line with template
 * definitions. Provides a three-way comparison between actual state, previous deployment state, and
 * desired state. For more information, see Using drift-aware change sets in the CloudFormation User
 * Guide.
 */
export const DeploymentMode = {
  RevertDrift: "REVERT_DRIFT",
} as const;
export type DeploymentMode = (typeof DeploymentMode)[keyof typeof DeploymentMode] | (string & {});

export const deploymentModeSchema: EnumSchema<DeploymentMode> = s.enumOf<DeploymentMode>(DeploymentMode);
