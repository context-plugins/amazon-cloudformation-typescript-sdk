import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { exportSchema, type Export } from "./export.js";

export type ListExportsOutput = {
  /** The output for the ListExports action. */
  exports?: Export[];
  /**
   * If the output exceeds 100 exported output values, a string that identifies the next page of
   * exports. If there is no additional page, this value is null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listExportsOutputSchema: Schema<ListExportsOutput> = s.object<ListExportsOutput>(
  {
    exports: s.optional(s.array(s.lazy(() => exportSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      exports: "Exports",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
