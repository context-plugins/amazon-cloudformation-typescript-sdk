import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionExecuteStackRefactorRequest = {
  /** @default "ExecuteStackRefactor" */
  action?: "ExecuteStackRefactor";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The ID associated with the stack refactor created from the CreateStackRefactor action. */
  stackRefactorId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionExecuteStackRefactorRequestSchema: Schema<ActionExecuteStackRefactorRequest> =
  s.object<ActionExecuteStackRefactorRequest>(
    {
      action: s.defaulted(s.literal("ExecuteStackRefactor"), "ExecuteStackRefactor"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackRefactorId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackRefactorId: "StackRefactorId",
      },
    },
    { additionalProperties: s.json() },
  );
