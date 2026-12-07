import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The failure mode of the invocation. */
export const FailureModeVariantWqtarb = {
  Fail: "FAIL",
  Warn: "WARN",
} as const;
export type FailureModeVariantWqtarb =
  | (typeof FailureModeVariantWqtarb)[keyof typeof FailureModeVariantWqtarb]
  | (string & {});

export const failureModeVariantWqtarbSchema: EnumSchema<FailureModeVariantWqtarb> =
  s.enumOf<FailureModeVariantWqtarb>(FailureModeVariantWqtarb);
