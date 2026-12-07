import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The DeletionPolicy assigned to resources in the generated template. Supported values are: DELETE
 * - delete all resources when the stack is deleted. RETAIN - retain all resources when the stack is
 * deleted. For more information, see DeletionPolicy attribute in the CloudFormation User Guide.
 */
export const DeletionPolicy = {
  Delete: "DELETE",
  Retain: "RETAIN",
} as const;
export type DeletionPolicy = (typeof DeletionPolicy)[keyof typeof DeletionPolicy] | (string & {});

export const deletionPolicySchema: EnumSchema<DeletionPolicy> = s.enumOf<DeletionPolicy>(DeletionPolicy);
