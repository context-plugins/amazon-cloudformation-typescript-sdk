import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines what action will be taken if stack creation fails. This must be one of: DO_NOTHING,
 * ROLLBACK, or DELETE. You can specify either OnFailure or DisableRollback, but not both. Although
 * the default setting is ROLLBACK, there is one exception. This exception occurs when a StackSet
 * attempts to deploy a stack instance and the stack instance fails to create successfully. In this
 * case, the CreateStack call overrides the default setting and sets the value of OnFailure to
 * DELETE. Default: ROLLBACK
 */
export const OnFailure = {
  DoNothing: "DO_NOTHING",
  Rollback: "ROLLBACK",
  Delete: "DELETE",
} as const;
export type OnFailure = (typeof OnFailure)[keyof typeof OnFailure] | (string & {});

export const onFailureSchema: EnumSchema<OnFailure> = s.enumOf<OnFailure>(OnFailure);
