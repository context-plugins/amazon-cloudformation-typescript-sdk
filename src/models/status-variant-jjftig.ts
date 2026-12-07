import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the StackSets that you want to get summary information about. */
export const StatusVariantJjftig = {
  Active: "ACTIVE",
  Deleted: "DELETED",
} as const;
export type StatusVariantJjftig =
  | (typeof StatusVariantJjftig)[keyof typeof StatusVariantJjftig]
  | (string & {});

export const statusVariantJjftigSchema: EnumSchema<StatusVariantJjftig> =
  s.enumOf<StatusVariantJjftig>(StatusVariantJjftig);
