import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Export = {
  /** The stack that contains the exported output name and value. */
  exportingStackId?: string;
  /**
   * The name of exported output value. Use this name and the Fn::ImportValue function to import the
   * associated value into other stacks. The name is defined in the Export field in the associated
   * stack's Outputs section.
   */
  name?: string;
  /**
   * The value of the exported output, such as a resource physical ID. This value is defined in the
   * Export field in the associated stack's Outputs section.
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportSchema: Schema<Export> = s.object<Export>(
  {
    exportingStackId: s.optional(s.string()),
    name: s.optional(s.string()),
    value: s.optional(s.string()),
    _keysMap: {
      exportingStackId: "ExportingStackId",
      name: "Name",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
