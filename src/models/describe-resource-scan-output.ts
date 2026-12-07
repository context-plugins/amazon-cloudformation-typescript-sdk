import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scanFilterSchema, type ScanFilter } from "./scan-filter.js";
import {
  statusAwsCloudFormationResourceScanApiSchema,
  type StatusAwsCloudFormationResourceScanApi,
} from "./status-aws-cloud-formation-resource-scan-api.js";

export type DescribeResourceScanOutput = {
  /**
   * The Amazon Resource Name (ARN) of the resource scan. The format is
   * arn:${Partition}:cloudformation:${Region}:${Account}:resourceScan/${Id}. An example is
   * arn:aws:cloudformation:us-east-1:123456789012:resourceScan/f5b490f7-7ed4-428a-aa06-31ff25db0772
   * .
   */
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
  /**
   * The list of resource types for the specified scan. Resource types are only available for scans
   * with a Status set to COMPLETE or FAILED .
   */
  resourceTypes?: string[];
  /**
   * The number of resources that were listed. This is only available for scans with a Status set to
   * COMPLETE, EXPIRED, or FAILED .
   */
  resourcesScanned?: number;
  /**
   * The number of resources that were read. This is only available for scans with a Status set to
   * COMPLETE, EXPIRED, or FAILED. This field may be 0 if the resource scan failed with a
   * ResourceScanLimitExceededException.
   */
  resourcesRead?: number;
  /** The scan filters that were used. */
  scanFilters?: ScanFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeResourceScanOutputSchema: Schema<DescribeResourceScanOutput> =
  s.object<DescribeResourceScanOutput>(
    {
      resourceScanId: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAwsCloudFormationResourceScanApiSchema)),
      statusReason: s.optional(s.string()),
      startTime: s.optional(s.dateTime()),
      endTime: s.optional(s.dateTime()),
      percentageCompleted: s.optional(s.float64()),
      resourceTypes: s.optional(s.array(s.string())),
      resourcesScanned: s.optional(s.int()),
      resourcesRead: s.optional(s.int()),
      scanFilters: s.optional(s.array(s.lazy(() => scanFilterSchema))),
      _keysMap: {
        resourceScanId: "ResourceScanId",
        status: "Status",
        statusReason: "StatusReason",
        startTime: "StartTime",
        endTime: "EndTime",
        percentageCompleted: "PercentageCompleted",
        resourceTypes: "ResourceTypes",
        resourcesScanned: "ResourcesScanned",
        resourcesRead: "ResourcesRead",
        scanFilters: "ScanFilters",
      },
    },
    { additionalProperties: s.json() },
  );
