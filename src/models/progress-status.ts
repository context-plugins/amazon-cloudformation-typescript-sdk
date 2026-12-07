import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the extension registration request. */
export const ProgressStatus = {
  Complete: "COMPLETE",
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
} as const;
export type ProgressStatus = (typeof ProgressStatus)[keyof typeof ProgressStatus] | (string & {});

export const progressStatusSchema: EnumSchema<ProgressStatus> = s.enumOf<ProgressStatus>(ProgressStatus);
