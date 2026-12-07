import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeConfigurationIdentifierSchema,
  type TypeConfigurationIdentifier,
} from "./type-configuration-identifier.js";

export type ActionBatchDescribeTypeConfigurationsRequest = {
  /** @default "BatchDescribeTypeConfigurations" */
  action?: "BatchDescribeTypeConfigurations";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The list of identifiers for the desired extension configurations. */
  typeConfigurationIdentifiers: TypeConfigurationIdentifier[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionBatchDescribeTypeConfigurationsRequestSchema: Schema<ActionBatchDescribeTypeConfigurationsRequest> =
  s.object<ActionBatchDescribeTypeConfigurationsRequest>(
    {
      action: s.defaulted(s.literal("BatchDescribeTypeConfigurations"), "BatchDescribeTypeConfigurations"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      typeConfigurationIdentifiers: s.array(s.lazy(() => typeConfigurationIdentifierSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        typeConfigurationIdentifiers: "TypeConfigurationIdentifiers",
      },
    },
    { additionalProperties: s.json() },
  );
