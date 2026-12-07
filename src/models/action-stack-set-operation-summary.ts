import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of operation: CREATE, UPDATE, or DELETE. Create and delete operations affect only the
 * specified stack instances that are associated with the specified StackSet. Update operations
 * affect both the StackSet itself and all associated StackSet instances.
 */
export const ActionStackSetOperationSummary = {
  Create: "CREATE",
  Update: "UPDATE",
  Delete: "DELETE",
  DetectDrift: "DETECT_DRIFT",
} as const;
export type ActionStackSetOperationSummary =
  | (typeof ActionStackSetOperationSummary)[keyof typeof ActionStackSetOperationSummary]
  | (string & {});

export const actionStackSetOperationSummarySchema: EnumSchema<ActionStackSetOperationSummary> =
  s.enumOf<ActionStackSetOperationSummary>(ActionStackSetOperationSummary);
