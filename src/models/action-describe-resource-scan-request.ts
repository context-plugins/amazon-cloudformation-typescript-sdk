import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeResourceScanRequest = {
  /** @default "DescribeResourceScan" */
  action?: "DescribeResourceScan";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The Amazon Resource Name (ARN) of the resource scan. */
  resourceScanId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeResourceScanRequestSchema: Schema<ActionDescribeResourceScanRequest> =
  s.object<ActionDescribeResourceScanRequest>(
    {
      action: s.defaulted(s.literal("DescribeResourceScan"), "DescribeResourceScan"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      resourceScanId: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        resourceScanId: "ResourceScanId",
      },
    },
    { additionalProperties: s.json() },
  );
