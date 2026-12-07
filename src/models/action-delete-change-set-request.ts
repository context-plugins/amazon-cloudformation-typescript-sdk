import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteChangeSetRequest = {
  /** @default "DeleteChangeSet" */
  action?: "DeleteChangeSet";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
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

export const actionDeleteChangeSetRequestSchema: Schema<ActionDeleteChangeSetRequest> =
  s.object<ActionDeleteChangeSetRequest>(
    {
      action: s.defaulted(s.literal("DeleteChangeSet"), "DeleteChangeSet"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      changeSetName: s.string(),
      stackName: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        changeSetName: "ChangeSetName",
        stackName: "StackName",
      },
    },
    { additionalProperties: s.json() },
  );
