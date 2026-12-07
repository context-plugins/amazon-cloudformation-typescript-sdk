import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stackStatusFilterSchema, type StackStatusFilter } from "./stack-status-filter.js";

export type ListStacksInput = {
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /**
   * Stack status to use as a filter. Specify one or more stack status codes to list only stacks
   * with the specified status codes. For a complete list of stack status codes, see the StackStatus
   * parameter of the Stack data type.
   */
  stackStatusFilter?: StackStatusFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStacksInputSchema: Schema<ListStacksInput> = s.object<ListStacksInput>(
  {
    nextToken: s.optional(s.string()),
    stackStatusFilter: s.optional(s.array(s.lazy(() => stackStatusFilterSchema))),
    _keysMap: {
      nextToken: "NextToken",
      stackStatusFilter: "StackStatusFilter",
    },
  },
  { additionalProperties: s.json() },
);
