import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StackSetAutoDeploymentTargetSummary = {
  /** The organization root ID or organizational unit (OU) IDs where the StackSet is targeted. */
  organizationalUnitId?: string;
  /** The list of Regions targeted for this organization or OU. */
  regions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stackSetAutoDeploymentTargetSummarySchema: Schema<StackSetAutoDeploymentTargetSummary> =
  s.object<StackSetAutoDeploymentTargetSummary>(
    {
      organizationalUnitId: s.optional(s.string()),
      regions: s.optional(s.array(s.string())),
      _keysMap: {
        organizationalUnitId: "OrganizationalUnitId",
        regions: "Regions",
      },
    },
    { additionalProperties: s.json() },
  );
