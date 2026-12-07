import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of change set operation. To create a change set for a new stack, specify CREATE. To
 * create a change set for an existing stack, specify UPDATE. To create a change set for an import
 * operation, specify IMPORT. If you create a change set for a new stack, CloudFormation creates a
 * stack with a unique stack ID, but no template or resources. The stack will be in the
 * REVIEW_IN_PROGRESS state until you execute the change set. By default, CloudFormation specifies
 * UPDATE. You can't use the UPDATE type to create a change set for a new stack or the CREATE type
 * to create a change set for an existing
 */
export const ChangeSetType = {
  Create: "CREATE",
  Update: "UPDATE",
  Import: "IMPORT",
} as const;
export type ChangeSetType = (typeof ChangeSetType)[keyof typeof ChangeSetType] | (string & {});

export const changeSetTypeSchema: EnumSchema<ChangeSetType> = s.enumOf<ChangeSetType>(ChangeSetType);
