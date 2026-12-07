import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the deletion mode for the stack. Possible values are: STANDARD - Use the standard
 * behavior. Specifying this value is the same as not specifying this parameter. FORCE_DELETE_STACK
 * - Delete the stack if it's stuck in a DELETE_FAILED state due to resource deletion failure.
 */
export const DeletionMode = {
  Standard: "STANDARD",
  ForceDeleteStack: "FORCE_DELETE_STACK",
} as const;
export type DeletionMode = (typeof DeletionMode)[keyof typeof DeletionMode] | (string & {});

export const deletionModeSchema: EnumSchema<DeletionMode> = s.enumOf<DeletionMode>(DeletionMode);
