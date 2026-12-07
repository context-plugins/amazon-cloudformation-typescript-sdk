import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeConfigurationIdentifierSchema,
  type TypeConfigurationIdentifier,
} from "./type-configuration-identifier.js";

export type BatchDescribeTypeConfigurationsError = {
  /** The error code. */
  errorCode?: string;
  /** The error message. */
  errorMessage?: string;
  typeConfigurationIdentifier?: TypeConfigurationIdentifier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDescribeTypeConfigurationsErrorSchema: Schema<BatchDescribeTypeConfigurationsError> =
  s.object<BatchDescribeTypeConfigurationsError>(
    {
      errorCode: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
      typeConfigurationIdentifier: s.optional(s.lazy(() => typeConfigurationIdentifierSchema)),
      _keysMap: {
        errorCode: "ErrorCode",
        errorMessage: "ErrorMessage",
        typeConfigurationIdentifier: "TypeConfigurationIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
