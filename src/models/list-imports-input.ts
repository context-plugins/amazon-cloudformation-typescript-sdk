import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListImportsInput = {
  /**
   * The name of the exported output value. CloudFormation returns the stack names that are
   * importing this value.
   */
  exportName: string;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImportsInputSchema: Schema<ListImportsInput> = s.object<ListImportsInput>(
  {
    exportName: s.string(),
    nextToken: s.optional(s.string()),
    _keysMap: {
      exportName: "ExportName",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
