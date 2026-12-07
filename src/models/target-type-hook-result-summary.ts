import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The target type that the Hook was invoked against. */
export const TargetTypeHookResultSummary = {
  ChangeSet: "CHANGE_SET",
  Stack: "STACK",
  Resource: "RESOURCE",
  CloudControl: "CLOUD_CONTROL",
} as const;
export type TargetTypeHookResultSummary =
  | (typeof TargetTypeHookResultSummary)[keyof typeof TargetTypeHookResultSummary]
  | (string & {});

export const targetTypeHookResultSummarySchema: EnumSchema<TargetTypeHookResultSummary> =
  s.enumOf<TargetTypeHookResultSummary>(TargetTypeHookResultSummary);
