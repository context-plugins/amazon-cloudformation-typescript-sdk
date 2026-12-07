import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListChangeSetsInput = {
  /**
   * The name or the Amazon Resource Name (ARN) of the stack for which you want to list change sets.
   */
  stackName: string;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listChangeSetsInputSchema: Schema<ListChangeSetsInput> = s.object<ListChangeSetsInput>(
  {
    stackName: s.string(),
    nextToken: s.optional(s.string()),
    _keysMap: {
      stackName: "StackName",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
