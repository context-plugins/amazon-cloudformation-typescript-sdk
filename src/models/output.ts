import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Output = {
  /** The key associated with the output. */
  outputKey?: string;
  /** The value associated with the output. */
  outputValue?: string;
  /** User defined description associated with the output. */
  description?: string;
  /** The name of the export associated with the output. */
  exportName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputSchema: Schema<Output> = s.object<Output>(
  {
    outputKey: s.optional(s.string()),
    outputValue: s.optional(s.string()),
    description: s.optional(s.string()),
    exportName: s.optional(s.string()),
    _keysMap: {
      outputKey: "OutputKey",
      outputValue: "OutputValue",
      description: "Description",
      exportName: "ExportName",
    },
  },
  { additionalProperties: s.json() },
);
