import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { nameSchema, type Name } from "./name.js";

export type OperationResultFilter = {
  /** The type of filter to apply. */
  name?: Name;
  /** The value to filter by. */
  values?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const operationResultFilterSchema: Schema<OperationResultFilter> = s.object<OperationResultFilter>(
  {
    name: s.optional(s.lazy(() => nameSchema)),
    values: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
