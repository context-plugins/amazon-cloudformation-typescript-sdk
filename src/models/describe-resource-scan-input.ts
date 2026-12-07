import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeResourceScanInput = {
  /** The Amazon Resource Name (ARN) of the resource scan. */
  resourceScanId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeResourceScanInputSchema: Schema<DescribeResourceScanInput> =
  s.object<DescribeResourceScanInput>(
    {
      resourceScanId: s.string(),
      _keysMap: {
        resourceScanId: "ResourceScanId",
      },
    },
    { additionalProperties: s.json() },
  );
