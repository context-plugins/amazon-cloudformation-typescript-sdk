import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventFilter = {
  /**
   * When set to true, only returns failed events within the operation. This helps quickly identify
   * root causes for a failed operation.
   */
  failedEvents?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventFilterSchema: Schema<EventFilter> = s.object<EventFilter>(
  {
    failedEvents: s.optional(s.boolean()),
    _keysMap: {
      failedEvents: "FailedEvents",
    },
  },
  { additionalProperties: s.json() },
);
