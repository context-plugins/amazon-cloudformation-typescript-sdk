import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { deletionPolicySchema, type DeletionPolicy } from "./deletion-policy.js";
import { updateReplacePolicySchema, type UpdateReplacePolicy } from "./update-replace-policy.js";

export type TemplateConfiguration = {
  /**
   * The DeletionPolicy assigned to resources in the generated template. Supported values are:
   * DELETE - delete all resources when the stack is deleted. RETAIN - retain all resources when the
   * stack is deleted. For more information, see DeletionPolicy attribute in the CloudFormation User
   * Guide.
   */
  deletionPolicy?: DeletionPolicy;
  /**
   * The UpdateReplacePolicy assigned to resources in the generated template. Supported values are:
   * DELETE - delete all resources when the resource is replaced during an update operation. RETAIN
   * - retain all resources when the resource is replaced during an update operation. For more
   * information, see UpdateReplacePolicy attribute in the CloudFormation User Guide.
   */
  updateReplacePolicy?: UpdateReplacePolicy;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const templateConfigurationSchema: Schema<TemplateConfiguration> = s.object<TemplateConfiguration>(
  {
    deletionPolicy: s.optional(s.lazy(() => deletionPolicySchema)),
    updateReplacePolicy: s.optional(s.lazy(() => updateReplacePolicySchema)),
    _keysMap: {
      deletionPolicy: "DeletionPolicy",
      updateReplacePolicy: "UpdateReplacePolicy",
    },
  },
  { additionalProperties: s.json() },
);
