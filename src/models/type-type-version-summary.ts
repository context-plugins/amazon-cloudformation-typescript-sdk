import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The kind of extension. */
export const TypeTypeVersionSummary = {
  Resource: "RESOURCE",
  Module: "MODULE",
  Hook: "HOOK",
} as const;
export type TypeTypeVersionSummary =
  | (typeof TypeTypeVersionSummary)[keyof typeof TypeTypeVersionSummary]
  | (string & {});

export const typeTypeVersionSummarySchema: EnumSchema<TypeTypeVersionSummary> =
  s.enumOf<TypeTypeVersionSummary>(TypeTypeVersionSummary);
