import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the signal, which is either success or failure. A failure signal causes
 * CloudFormation to immediately fail the stack creation or update.
 */
export const StatusSuccess = {
  Success: "SUCCESS",
  Failure: "FAILURE",
} as const;
export type StatusSuccess = (typeof StatusSuccess)[keyof typeof StatusSuccess] | (string & {});

export const statusSuccessSchema: EnumSchema<StatusSuccess> = s.enumOf<StatusSuccess>(StatusSuccess);
