import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListImportsOutput = {
  /** A list of stack names that are importing the specified exported output value. */
  imports?: string[];
  /**
   * A string that identifies the next page of exports. If there is no additional page, this value
   * is null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listImportsOutputSchema: Schema<ListImportsOutput> = s.object<ListImportsOutput>(
  {
    imports: s.optional(s.array(s.string())),
    nextToken: s.optional(s.string()),
    _keysMap: {
      imports: "Imports",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
