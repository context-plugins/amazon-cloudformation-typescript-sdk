import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Determines what action will be taken if stack creation fails. If this parameter is specified, the
 * DisableRollback parameter to the ExecuteChangeSet API operation must not be specified. This must
 * be one of these values: DELETE - Deletes the change set if the stack creation fails. This is only
 * valid when the ChangeSetType parameter is set to CREATE. If the deletion of the stack fails, the
 * status of the stack is DELETE_FAILED. DO_NOTHING - if the stack creation fails, do nothing. This
 * is equivalent to specifying true for the DisableRollback parameter to the ExecuteChangeSet API
 * operation. ROLLBAC
 */
export const OnStackFailure = {
  DoNothing: "DO_NOTHING",
  Rollback: "ROLLBACK",
  Delete: "DELETE",
} as const;
export type OnStackFailure = (typeof OnStackFailure)[keyof typeof OnStackFailure] | (string & {});

export const onStackFailureSchema: EnumSchema<OnStackFailure> = s.enumOf<OnStackFailure>(OnStackFailure);
