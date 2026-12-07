import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Status of the resource scan. IN_PROGRESS The resource scan is still in progress. COMPLETE The
 * resource scan is complete. EXPIRED The resource scan has expired. FAILED The resource scan has
 * failed.
 */
export const StatusAwsCloudFormationResourceScanApi = {
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
  Complete: "COMPLETE",
  Expired: "EXPIRED",
} as const;
export type StatusAwsCloudFormationResourceScanApi =
  | (typeof StatusAwsCloudFormationResourceScanApi)[keyof typeof StatusAwsCloudFormationResourceScanApi]
  | (string & {});

export const statusAwsCloudFormationResourceScanApiSchema: EnumSchema<StatusAwsCloudFormationResourceScanApi> =
  s.enumOf<StatusAwsCloudFormationResourceScanApi>(StatusAwsCloudFormationResourceScanApi);
