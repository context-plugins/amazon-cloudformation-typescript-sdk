import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The contract test status of the registered extension version. To return the extension test status
 * of a specific extension version, you must specify VersionId. This applies only to registered
 * private extension versions. CloudFormation doesn't return this information for public extensions,
 * whether they are activated in your account. PASSED: The extension has passed all its contract
 * tests. An extension must have a test status of PASSED before it can be published. For more
 * information, see Publishing extensions to make them available for public use in the
 * CloudFormation Command Line Interface (CLI
 */
export const TypeTestsStatus = {
  Passed: "PASSED",
  Failed: "FAILED",
  InProgress: "IN_PROGRESS",
  NotTested: "NOT_TESTED",
} as const;
export type TypeTestsStatus = (typeof TypeTestsStatus)[keyof typeof TypeTestsStatus] | (string & {});

export const typeTestsStatusSchema: EnumSchema<TypeTestsStatus> = s.enumOf<TypeTestsStatus>(TypeTestsStatus);
