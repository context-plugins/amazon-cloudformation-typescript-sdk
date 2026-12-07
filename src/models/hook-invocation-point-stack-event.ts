import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The specific point in the provisioning process where the Hook is invoked. */
export const HookInvocationPointStackEvent = {
  PreProvision: "PRE_PROVISION",
} as const;
export type HookInvocationPointStackEvent =
  | (typeof HookInvocationPointStackEvent)[keyof typeof HookInvocationPointStackEvent]
  | (string & {});

export const hookInvocationPointStackEventSchema: EnumSchema<HookInvocationPointStackEvent> =
  s.enumOf<HookInvocationPointStackEvent>(HookInvocationPointStackEvent);
