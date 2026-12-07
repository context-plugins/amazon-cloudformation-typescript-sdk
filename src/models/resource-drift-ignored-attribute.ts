import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonSchema, type Reason } from "./reason.js";

export type ResourceDriftIgnoredAttribute = {
  /** Path of the resource attribute for which drift was ignored. */
  path?: string;
  /**
   * Reason why drift was ignored for the attribute, can have 3 possible values: WRITE_ONLY_PROPERTY
   * – Property is not included in read response for the resource’s live state. MANAGED_BY_AWS –
   * Property is managed by an Amazon Web Services service and is expected to be dynamically
   * modified. SENSITIVE_PROPERTY – Property has a sensitive value, such as an Amazon Web Services
   * Secrets Manager value.
   */
  reason?: Reason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceDriftIgnoredAttributeSchema: Schema<ResourceDriftIgnoredAttribute> =
  s.object<ResourceDriftIgnoredAttribute>(
    {
      path: s.optional(s.string()),
      reason: s.optional(s.lazy(() => reasonSchema)),
      _keysMap: {
        path: "Path",
        reason: "Reason",
      },
    },
    { additionalProperties: s.json() },
  );
