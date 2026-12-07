import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Status of the processing of a resource in a generated template. InProgress The resource
 * processing is still in progress. Complete The resource processing is complete. Pending The
 * resource processing is pending. Failed The resource processing has failed.
 */
export const ResourceStatus = {
  Pending: "PENDING",
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
  Complete: "COMPLETE",
} as const;
export type ResourceStatus = (typeof ResourceStatus)[keyof typeof ResourceStatus] | (string & {});

export const resourceStatusSchema: EnumSchema<ResourceStatus> = s.enumOf<ResourceStatus>(ResourceStatus);
