import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetHookResultInput = {
  /**
   * The unique identifier (ID) of the Hook invocation result that you want details about. You can
   * get the ID from the ListHookResults operation.
   */
  hookResultId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getHookResultInputSchema: Schema<GetHookResultInput> = s.object<GetHookResultInput>(
  {
    hookResultId: s.optional(s.string()),
    _keysMap: {
      hookResultId: "HookResultId",
    },
  },
  { additionalProperties: s.json() },
);
