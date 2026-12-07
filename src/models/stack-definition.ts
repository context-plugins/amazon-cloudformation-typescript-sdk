import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StackDefinition = {
  /** The name associated with the stack. */
  stackName?: string;
  /** The file path for the stack template file. */
  templateBody?: string;
  /** The desired final state of the stack template. */
  templateUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stackDefinitionSchema: Schema<StackDefinition> = s.object<StackDefinition>(
  {
    stackName: s.optional(s.string()),
    templateBody: s.optional(s.string()),
    templateUrl: s.optional(s.string()),
    _keysMap: {
      stackName: "StackName",
      templateBody: "TemplateBody",
      templateUrl: "TemplateURL",
    },
  },
  { additionalProperties: s.json() },
);
