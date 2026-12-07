import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDescribeOrganizationsAccessOutputSchema,
  type StatusDescribeOrganizationsAccessOutput,
} from "./status-describe-organizations-access-output.js";

export type DescribeOrganizationsAccessOutput = {
  /** Presents the status of the OrganizationAccess. */
  status?: StatusDescribeOrganizationsAccessOutput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeOrganizationsAccessOutputSchema: Schema<DescribeOrganizationsAccessOutput> =
  s.object<DescribeOrganizationsAccessOutput>(
    {
      status: s.optional(s.lazy(() => statusDescribeOrganizationsAccessOutputSchema)),
      _keysMap: {
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
