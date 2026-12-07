import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scanFilterSchema, type ScanFilter } from "./scan-filter.js";

export type StartResourceScanInput = {
  /**
   * A unique identifier for this StartResourceScan request. Specify this token if you plan to retry
   * requests so that CloudFormation knows that you're not attempting to start a new resource scan.
   */
  clientRequestToken?: string;
  /** The scan filters to use. */
  scanFilters?: ScanFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startResourceScanInputSchema: Schema<StartResourceScanInput> = s.object<StartResourceScanInput>(
  {
    clientRequestToken: s.optional(s.string()),
    scanFilters: s.optional(s.array(s.lazy(() => scanFilterSchema))),
    _keysMap: {
      clientRequestToken: "ClientRequestToken",
      scanFilters: "ScanFilters",
    },
  },
  { additionalProperties: s.json() },
);
