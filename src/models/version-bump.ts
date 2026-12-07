import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Manually updates a previously-activated type to a new major or minor version, if available. You
 * can also use this parameter to update the value of AutoUpdate. MAJOR: CloudFormation updates the
 * extension to the newest major version, if one is available. MINOR: CloudFormation updates the
 * extension to the newest minor version, if one is available.
 */
export const VersionBump = {
  Major: "MAJOR",
  Minor: "MINOR",
} as const;
export type VersionBump = (typeof VersionBump)[keyof typeof VersionBump] | (string & {});

export const versionBumpSchema: EnumSchema<VersionBump> = s.enumOf<VersionBump>(VersionBump);
