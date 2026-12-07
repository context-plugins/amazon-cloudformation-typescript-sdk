import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteChangeSetInput = {
  /** The name or Amazon Resource Name (ARN) of the change set that you want to delete. */
  changeSetName: string;
  /**
   * If you specified the name of a change set to delete, specify the stack name or Amazon Resource
   * Name (ARN) that's associated with it.
   */
  stackName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteChangeSetInputSchema: Schema<DeleteChangeSetInput> = s.object<DeleteChangeSetInput>(
  {
    changeSetName: s.string(),
    stackName: s.optional(s.string()),
    _keysMap: {
      changeSetName: "ChangeSetName",
      stackName: "StackName",
    },
  },
  { additionalProperties: s.json() },
);
