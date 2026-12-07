import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The target type. */
export const TargetTypeListHookResultsOutput = {
  ChangeSet: "CHANGE_SET",
  Stack: "STACK",
  Resource: "RESOURCE",
  CloudControl: "CLOUD_CONTROL",
} as const;
export type TargetTypeListHookResultsOutput =
  | (typeof TargetTypeListHookResultsOutput)[keyof typeof TargetTypeListHookResultsOutput]
  | (string & {});

export const targetTypeListHookResultsOutputSchema: EnumSchema<TargetTypeListHookResultsOutput> =
  s.enumOf<TargetTypeListHookResultsOutput>(TargetTypeListHookResultsOutput);
