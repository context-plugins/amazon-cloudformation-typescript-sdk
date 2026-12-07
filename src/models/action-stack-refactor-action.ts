import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The action that CloudFormation takes on the stack. */
export const ActionStackRefactorAction = {
  Move: "MOVE",
  Create: "CREATE",
} as const;
export type ActionStackRefactorAction =
  | (typeof ActionStackRefactorAction)[keyof typeof ActionStackRefactorAction]
  | (string & {});

export const actionStackRefactorActionSchema: EnumSchema<ActionStackRefactorAction> =
  s.enumOf<ActionStackRefactorAction>(ActionStackRefactorAction);
