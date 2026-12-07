import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TypeConfigurationNotFoundExceptionError = {
  /** A message with details about the error that occurred. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const typeConfigurationNotFoundExceptionErrorSchema: Schema<TypeConfigurationNotFoundExceptionError> =
  s.object<TypeConfigurationNotFoundExceptionError>(
    {
      message: s.optional(s.string()),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
