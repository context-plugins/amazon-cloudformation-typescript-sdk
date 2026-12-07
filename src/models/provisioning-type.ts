import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * For resource type extensions, the provisioning behavior of the resource type. CloudFormation
 * determines the provisioning type during registration, based on the types of handlers in the
 * schema handler package submitted. Valid values include: FULLY_MUTABLE: The resource type includes
 * an update handler to process updates to the type during stack update operations. IMMUTABLE: The
 * resource type doesn't include an update handler, so the type can't be updated and must instead be
 * replaced during stack update operations. NON_PROVISIONABLE: The resource type doesn't include all
 * the following handlers, a
 */
export const ProvisioningType = {
  NonProvisionable: "NON_PROVISIONABLE",
  Immutable: "IMMUTABLE",
  FullyMutable: "FULLY_MUTABLE",
} as const;
export type ProvisioningType = (typeof ProvisioningType)[keyof typeof ProvisioningType] | (string & {});

export const provisioningTypeSchema: EnumSchema<ProvisioningType> =
  s.enumOf<ProvisioningType>(ProvisioningType);
