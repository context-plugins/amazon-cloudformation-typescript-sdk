import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scanTypeSchema, type ScanType } from "./scan-type.js";
import {
  statusAwsCloudFormationResourceScanApiSchema,
  type StatusAwsCloudFormationResourceScanApi,
} from "./status-aws-cloud-formation-resource-scan-api.js";

export type ResourceScanSummary = {
  /** The Amazon Resource Name (ARN) of the resource scan. */
  resourceScanId?: string;
  /**
   * Status of the resource scan. IN_PROGRESS The resource scan is still in progress. COMPLETE The
   * resource scan is complete. EXPIRED The resource scan has expired. FAILED The resource scan has
   * failed.
   */
  status?: StatusAwsCloudFormationResourceScanApi;
  /** The reason for the resource scan status, providing more information if a failure happened. */
  statusReason?: string;
  /** The time that the resource scan was started. */
  startTime?: Date;
  /** The time that the resource scan was finished. */
  endTime?: Date;
  /** The percentage of the resource scan that has been completed. */
  percentageCompleted?: number;
  /** The scan type that has been completed. */
  scanType?: ScanType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceScanSummarySchema: Schema<ResourceScanSummary> = s.object<ResourceScanSummary>(
  {
    resourceScanId: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAwsCloudFormationResourceScanApiSchema)),
    statusReason: s.optional(s.string()),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    percentageCompleted: s.optional(s.float64()),
    scanType: s.optional(s.lazy(() => scanTypeSchema)),
    _keysMap: {
      resourceScanId: "ResourceScanId",
      status: "Status",
      statusReason: "StatusReason",
      startTime: "StartTime",
      endTime: "EndTime",
      percentageCompleted: "PercentageCompleted",
      scanType: "ScanType",
    },
  },
  { additionalProperties: s.json() },
);
