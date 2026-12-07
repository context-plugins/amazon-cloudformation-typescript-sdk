import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The language to use to retrieve for the generated template. Supported values are: JSON YAML */
export const Format = {
  Json: "JSON",
  Yaml: "YAML",
} as const;
export type Format = (typeof Format)[keyof typeof Format] | (string & {});

export const formatSchema: EnumSchema<Format> = s.enumOf<Format>(Format);
