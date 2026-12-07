import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeactivateOrganizationsAccessRequest = {
  /** @default "DeactivateOrganizationsAccess" */
  action?: "DeactivateOrganizationsAccess";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeactivateOrganizationsAccessRequestSchema: Schema<ActionDeactivateOrganizationsAccessRequest> =
  s.object<ActionDeactivateOrganizationsAccessRequest>(
    {
      action: s.defaulted(s.literal("DeactivateOrganizationsAccess"), "DeactivateOrganizationsAccess"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      _keysMap: {
        action: "Action",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
