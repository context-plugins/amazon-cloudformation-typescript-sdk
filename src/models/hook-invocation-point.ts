import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The point in the operation lifecycle when the Hook was invoked. */
export const HookInvocationPoint = {
  PreProvision: "PRE_PROVISION",
} as const;
export type HookInvocationPoint =
  | (typeof HookInvocationPoint)[keyof typeof HookInvocationPoint]
  | (string & {});

export const hookInvocationPointSchema: EnumSchema<HookInvocationPoint> =
  s.enumOf<HookInvocationPoint>(HookInvocationPoint);
