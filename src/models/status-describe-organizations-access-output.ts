import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Presents the status of the OrganizationAccess. */
export const StatusDescribeOrganizationsAccessOutput = {
  Enabled: "ENABLED",
  Disabled: "DISABLED",
  DisabledPermanently: "DISABLED_PERMANENTLY",
} as const;
export type StatusDescribeOrganizationsAccessOutput =
  | (typeof StatusDescribeOrganizationsAccessOutput)[keyof typeof StatusDescribeOrganizationsAccessOutput]
  | (string & {});

export const statusDescribeOrganizationsAccessOutputSchema: EnumSchema<StatusDescribeOrganizationsAccessOutput> =
  s.enumOf<StatusDescribeOrganizationsAccessOutput>(StatusDescribeOrganizationsAccessOutput);
