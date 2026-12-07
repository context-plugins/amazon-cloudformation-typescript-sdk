import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SetTypeConfigurationOutput = {
  /**
   * The Amazon Resource Name (ARN) for the configuration data in this account and Region.
   * Conditional: You must specify ConfigurationArn, or Type and TypeName.
   */
  configurationArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setTypeConfigurationOutputSchema: Schema<SetTypeConfigurationOutput> =
  s.object<SetTypeConfigurationOutput>(
    {
      configurationArn: s.optional(s.string()),
      _keysMap: {
        configurationArn: "ConfigurationArn",
      },
    },
    { additionalProperties: s.json() },
  );
