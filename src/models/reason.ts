import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Reason why drift was ignored for the attribute, can have 3 possible values: WRITE_ONLY_PROPERTY –
 * Property is not included in read response for the resource’s live state. MANAGED_BY_AWS –
 * Property is managed by an Amazon Web Services service and is expected to be dynamically modified.
 * SENSITIVE_PROPERTY – Property has a sensitive value, such as an Amazon Web Services Secrets
 * Manager value.
 */
export const Reason = {
  ManagedByAws: "MANAGED_BY_AWS",
  WriteOnlyProperty: "WRITE_ONLY_PROPERTY",
  SensitiveProperty: "SENSITIVE_PROPERTY",
} as const;
export type Reason = (typeof Reason)[keyof typeof Reason] | (string & {});

export const reasonSchema: EnumSchema<Reason> = s.enumOf<Reason>(Reason);
