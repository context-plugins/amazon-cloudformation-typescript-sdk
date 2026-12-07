import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The scope at which the extension is visible and usable in CloudFormation operations. Valid values
 * include: PRIVATE: The extension is only visible and usable within the account in which it is
 * registered. CloudFormation marks any extensions you register as PRIVATE. PUBLIC: The extension is
 * publicly visible and usable within any Amazon Web Services account.
 */
export const Visibility = {
  Public: "PUBLIC",
  Private: "PRIVATE",
} as const;
export type Visibility = (typeof Visibility)[keyof typeof Visibility] | (string & {});

export const visibilitySchema: EnumSchema<Visibility> = s.enumOf<Visibility>(Visibility);
