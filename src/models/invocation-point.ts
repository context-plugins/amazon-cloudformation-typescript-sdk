import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The specific point in the provisioning process where the Hook is invoked. */
export const InvocationPoint = {
  PreProvision: "PRE_PROVISION",
} as const;
export type InvocationPoint = (typeof InvocationPoint)[keyof typeof InvocationPoint] | (string & {});

export const invocationPointSchema: EnumSchema<InvocationPoint> = s.enumOf<InvocationPoint>(InvocationPoint);
