import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The concurrency type of deploying StackSets operations in Regions, could be in parallel or one
 * Region at a time.
 */
export const RegionConcurrencyType = {
  Sequential: "SEQUENTIAL",
  Parallel: "PARALLEL",
} as const;
export type RegionConcurrencyType =
  | (typeof RegionConcurrencyType)[keyof typeof RegionConcurrencyType]
  | (string & {});

export const regionConcurrencyTypeSchema: EnumSchema<RegionConcurrencyType> =
  s.enumOf<RegionConcurrencyType>(RegionConcurrencyType);
