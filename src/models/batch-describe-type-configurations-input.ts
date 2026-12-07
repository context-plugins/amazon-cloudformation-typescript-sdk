import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeConfigurationIdentifierSchema,
  type TypeConfigurationIdentifier,
} from "./type-configuration-identifier.js";

export type BatchDescribeTypeConfigurationsInput = {
  /** The list of identifiers for the desired extension configurations. */
  typeConfigurationIdentifiers: TypeConfigurationIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDescribeTypeConfigurationsInputSchema: Schema<BatchDescribeTypeConfigurationsInput> =
  s.object<BatchDescribeTypeConfigurationsInput>(
    {
      typeConfigurationIdentifiers: s.array(s.lazy(() => typeConfigurationIdentifierSchema)),
      _keysMap: {
        typeConfigurationIdentifiers: "TypeConfigurationIdentifiers",
      },
    },
    { additionalProperties: s.json() },
  );
