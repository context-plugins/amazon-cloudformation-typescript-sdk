import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * [Service-managed permissions] Specifies whether you are acting as an account administrator in the
 * organization's management account or as a delegated administrator in a member account. By
 * default, SELF is specified. If you are signed in to the management account, specify SELF. If you
 * are signed in to a delegated administrator account, specify DELEGATED_ADMIN. Your Amazon Web
 * Services account must be registered as a delegated administrator in the management account. For
 * more information, see Register a delegated administrator in the CloudFormation User Guide.
 */
export const CallAs = {
  Self: "SELF",
  DelegatedAdmin: "DELEGATED_ADMIN",
} as const;
export type CallAs = (typeof CallAs)[keyof typeof CallAs] | (string & {});

export const callAsSchema: EnumSchema<CallAs> = s.enumOf<CallAs>(CallAs);
