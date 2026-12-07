import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchDescribeTypeConfigurationsErrorSchema,
  type BatchDescribeTypeConfigurationsError,
} from "./batch-describe-type-configurations-error.js";
import {
  typeConfigurationDetailsSchema,
  type TypeConfigurationDetails,
} from "./type-configuration-details.js";
import {
  typeConfigurationIdentifierSchema,
  type TypeConfigurationIdentifier,
} from "./type-configuration-identifier.js";

export type BatchDescribeTypeConfigurationsOutput = {
  /**
   * A list of information concerning any errors generated during the setting of the specified
   * configurations.
   */
  errors?: BatchDescribeTypeConfigurationsError[];
  /**
   * A list of any of the specified extension configurations that CloudFormation could not process
   * for any reason.
   */
  unprocessedTypeConfigurations?: TypeConfigurationIdentifier[];
  /** A list of any of the specified extension configurations from the CloudFormation registry. */
  typeConfigurations?: TypeConfigurationDetails[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchDescribeTypeConfigurationsOutputSchema: Schema<BatchDescribeTypeConfigurationsOutput> =
  s.object<BatchDescribeTypeConfigurationsOutput>(
    {
      errors: s.optional(s.array(s.lazy(() => batchDescribeTypeConfigurationsErrorSchema))),
      unprocessedTypeConfigurations: s.optional(s.array(s.lazy(() => typeConfigurationIdentifierSchema))),
      typeConfigurations: s.optional(s.array(s.lazy(() => typeConfigurationDetailsSchema))),
      _keysMap: {
        errors: "Errors",
        unprocessedTypeConfigurations: "UnprocessedTypeConfigurations",
        typeConfigurations: "TypeConfigurations",
      },
    },
    { additionalProperties: s.json() },
  );
