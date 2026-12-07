import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Scope = {
  Properties: "Properties",
  Metadata: "Metadata",
  CreationPolicy: "CreationPolicy",
  UpdatePolicy: "UpdatePolicy",
  DeletionPolicy: "DeletionPolicy",
  UpdateReplacePolicy: "UpdateReplacePolicy",
  Tags: "Tags",
} as const;
export type Scope = (typeof Scope)[keyof typeof Scope] | (string & {});

export const scopeSchema: EnumSchema<Scope> = s.enumOf<Scope>(Scope);
