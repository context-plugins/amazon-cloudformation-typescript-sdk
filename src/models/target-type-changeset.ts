import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Filters results by target type. Currently, only CHANGE_SET and CLOUD_CONTROL are supported filter
 * options. Required when TargetId is specified and cannot be used otherwise.
 */
export const TargetTypeChangeset = {
  ChangeSet: "CHANGE_SET",
  Stack: "STACK",
  Resource: "RESOURCE",
  CloudControl: "CLOUD_CONTROL",
} as const;
export type TargetTypeChangeset =
  | (typeof TargetTypeChangeset)[keyof typeof TargetTypeChangeset]
  | (string & {});

export const targetTypeChangesetSchema: EnumSchema<TargetTypeChangeset> =
  s.enumOf<TargetTypeChangeset>(TargetTypeChangeset);
