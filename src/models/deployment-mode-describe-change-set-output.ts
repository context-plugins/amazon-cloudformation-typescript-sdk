import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The deployment mode specified when the change set was created. Valid value is REVERT_DRIFT. Only
 * present for drift-aware change sets.
 */
export const DeploymentModeDescribeChangeSetOutput = {
  RevertDrift: "REVERT_DRIFT",
} as const;
export type DeploymentModeDescribeChangeSetOutput =
  | (typeof DeploymentModeDescribeChangeSetOutput)[keyof typeof DeploymentModeDescribeChangeSetOutput]
  | (string & {});

export const deploymentModeDescribeChangeSetOutputSchema: EnumSchema<DeploymentModeDescribeChangeSetOutput> =
  s.enumOf<DeploymentModeDescribeChangeSetOutput>(DeploymentModeDescribeChangeSetOutput);
