import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The detection type is one of the following: Auto: CloudFormation figured out the mapping on its
 * own. Manual: The customer provided the mapping in the ResourceMapping parameter.
 */
export const Detection = {
  Auto: "AUTO",
  Manual: "MANUAL",
} as const;
export type Detection = (typeof Detection)[keyof typeof Detection] | (string & {});

export const detectionSchema: EnumSchema<Detection> = s.enumOf<Detection>(Detection);
