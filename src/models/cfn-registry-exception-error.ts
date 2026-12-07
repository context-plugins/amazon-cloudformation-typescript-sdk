import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CfnRegistryExceptionError = {
  /** A message with details about the error that occurred. */
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cfnRegistryExceptionErrorSchema: Schema<CfnRegistryExceptionError> =
  s.object<CfnRegistryExceptionError>(
    {
      message: s.optional(s.string()),
      _keysMap: {
        message: "Message",
      },
    },
    { additionalProperties: s.json() },
  );
