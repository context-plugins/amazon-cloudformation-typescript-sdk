import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionActivateOrganizationsAccessRequest = {
  /** @default "ActivateOrganizationsAccess" */
  action?: "ActivateOrganizationsAccess";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionActivateOrganizationsAccessRequestSchema: Schema<ActionActivateOrganizationsAccessRequest> =
  s.object<ActionActivateOrganizationsAccessRequest>(
    {
      action: s.defaulted(s.literal("ActivateOrganizationsAccess"), "ActivateOrganizationsAccess"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      _keysMap: {
        action: "Action",
        version: "Version",
      },
    },
    { additionalProperties: s.json() },
  );
