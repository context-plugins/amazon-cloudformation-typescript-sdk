import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AccountLimit = {
  /**
   * The name of the account limit. Values: ConcurrentResourcesLimit | StackLimit |
   * StackOutputsLimit
   */
  name?: string;
  /** The value that's associated with the account limit name. */
  value?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accountLimitSchema: Schema<AccountLimit> = s.object<AccountLimit>(
  {
    name: s.optional(s.string()),
    value: s.optional(s.int()),
    _keysMap: {
      name: "Name",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
