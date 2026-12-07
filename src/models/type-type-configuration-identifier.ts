import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of extension. */
export const TypeTypeConfigurationIdentifier = {
  Resource: "RESOURCE",
  Module: "MODULE",
  Hook: "HOOK",
} as const;
export type TypeTypeConfigurationIdentifier =
  | (typeof TypeTypeConfigurationIdentifier)[keyof typeof TypeTypeConfigurationIdentifier]
  | (string & {});

export const typeTypeConfigurationIdentifierSchema: EnumSchema<TypeTypeConfigurationIdentifier> =
  s.enumOf<TypeTypeConfigurationIdentifier>(TypeTypeConfigurationIdentifier);
