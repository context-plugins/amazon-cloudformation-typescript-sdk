import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * For resource types, the provisioning behavior of the resource type. CloudFormation determines the
 * provisioning type during registration, based on the types of handlers in the schema handler
 * package submitted. Valid values include: FULLY_MUTABLE: The resource type includes an update
 * handler to process updates to the type during stack update operations. IMMUTABLE: The resource
 * type doesn't include an update handler, so the type can't be updated and must instead be replaced
 * during stack update operations. NON_PROVISIONABLE: The resource type doesn't include create,
 * read, and delete handlers, and
 */
export const ProvisioningTypeVariantKjntbb = {
  NonProvisionable: "NON_PROVISIONABLE",
  Immutable: "IMMUTABLE",
  FullyMutable: "FULLY_MUTABLE",
} as const;
export type ProvisioningTypeVariantKjntbb =
  | (typeof ProvisioningTypeVariantKjntbb)[keyof typeof ProvisioningTypeVariantKjntbb]
  | (string & {});

export const provisioningTypeVariantKjntbbSchema: EnumSchema<ProvisioningTypeVariantKjntbb> =
  s.enumOf<ProvisioningTypeVariantKjntbb>(ProvisioningTypeVariantKjntbb);
