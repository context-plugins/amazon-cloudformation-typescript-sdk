import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An optional field that contains information about the detailed status of the stack event.
 * CONFIGURATION_COMPLETE - all of the resources in the stack have reached that event. For more
 * information, see Understand CloudFormation stack creation events in the CloudFormation User
 * Guide. VALIDATION_FAILED - template validation failed because of invalid properties in the
 * template. The ResourceStatusReason field shows what properties are defined incorrectly.
 */
export const DetailedStatusStackEvent = {
  ConfigurationComplete: "CONFIGURATION_COMPLETE",
  ValidationFailed: "VALIDATION_FAILED",
} as const;
export type DetailedStatusStackEvent =
  | (typeof DetailedStatusStackEvent)[keyof typeof DetailedStatusStackEvent]
  | (string & {});

export const detailedStatusStackEventSchema: EnumSchema<DetailedStatusStackEvent> =
  s.enumOf<DetailedStatusStackEvent>(DetailedStatusStackEvent);
