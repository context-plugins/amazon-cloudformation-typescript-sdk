import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The UpdateReplacePolicy assigned to resources in the generated template. Supported values are:
 * DELETE - delete all resources when the resource is replaced during an update operation. RETAIN -
 * retain all resources when the resource is replaced during an update operation. For more
 * information, see UpdateReplacePolicy attribute in the CloudFormation User Guide.
 */
export const UpdateReplacePolicy = {
  Delete: "DELETE",
  Retain: "RETAIN",
} as const;
export type UpdateReplacePolicy =
  | (typeof UpdateReplacePolicy)[keyof typeof UpdateReplacePolicy]
  | (string & {});

export const updateReplacePolicySchema: EnumSchema<UpdateReplacePolicy> =
  s.enumOf<UpdateReplacePolicy>(UpdateReplacePolicy);
