import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the extension registration request. The default is IN_PROGRESS. */
export const RegistrationStatusFilter = {
  Complete: "COMPLETE",
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
} as const;
export type RegistrationStatusFilter =
  | (typeof RegistrationStatusFilter)[keyof typeof RegistrationStatusFilter]
  | (string & {});

export const registrationStatusFilterSchema: EnumSchema<RegistrationStatusFilter> =
  s.enumOf<RegistrationStatusFilter>(RegistrationStatusFilter);
