import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartResourceScanOutput = {
  /**
   * The Amazon Resource Name (ARN) of the resource scan. The format is
   * arn:${Partition}:cloudformation:${Region}:${Account}:resourceScan/${Id}. An example is
   * arn:aws:cloudformation:us-east-1:123456789012:resourceScan/f5b490f7-7ed4-428a-aa06-31ff25db0772
   * .
   */
  resourceScanId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startResourceScanOutputSchema: Schema<StartResourceScanOutput> =
  s.object<StartResourceScanOutput>(
    {
      resourceScanId: s.optional(s.string()),
      _keysMap: {
        resourceScanId: "ResourceScanId",
      },
    },
    { additionalProperties: s.json() },
  );
