import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of event. */
export const EventType = {
  StackEvent: "STACK_EVENT",
  ProgressEvent: "PROGRESS_EVENT",
  ValidationError: "VALIDATION_ERROR",
  ProvisioningError: "PROVISIONING_ERROR",
  HookInvocationError: "HOOK_INVOCATION_ERROR",
} as const;
export type EventType = (typeof EventType)[keyof typeof EventType] | (string & {});

export const eventTypeSchema: EnumSchema<EventType> = s.enumOf<EventType>(EventType);
