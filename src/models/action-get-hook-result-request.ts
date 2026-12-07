import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionGetHookResultRequest = {
  /** @default "GetHookResult" */
  action?: "GetHookResult";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The unique identifier (ID) of the Hook invocation result that you want details about. You can
   * get the ID from the ListHookResults operation.
   */
  hookResultId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetHookResultRequestSchema: Schema<ActionGetHookResultRequest> =
  s.object<ActionGetHookResultRequest>(
    {
      action: s.defaulted(s.literal("GetHookResult"), "GetHookResult"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      hookResultId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        hookResultId: "HookResultId",
      },
    },
    { additionalProperties: s.json() },
  );
