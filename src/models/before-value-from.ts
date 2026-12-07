import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates the source of the before value. Valid values: ACTUAL_STATE – The before value
 * represents current actual state. PREVIOUS_DEPLOYMENT_STATE – The before value represents the
 * previous CloudFormation deployment state. Only present for drift-aware change sets.
 */
export const BeforeValueFrom = {
  PreviousDeploymentState: "PREVIOUS_DEPLOYMENT_STATE",
  ActualState: "ACTUAL_STATE",
} as const;
export type BeforeValueFrom = (typeof BeforeValueFrom)[keyof typeof BeforeValueFrom] | (string & {});

export const beforeValueFromSchema: EnumSchema<BeforeValueFrom> = s.enumOf<BeforeValueFrom>(BeforeValueFrom);
