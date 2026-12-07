import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionListExportsRequest = {
  /** @default "ListExports" */
  action?: "ListExports";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionListExportsRequestSchema: Schema<ActionListExportsRequest> =
  s.object<ActionListExportsRequest>(
    {
      action: s.defaulted(s.literal("ListExports"), "ListExports"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
