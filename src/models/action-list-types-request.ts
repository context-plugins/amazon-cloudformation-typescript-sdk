import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  deprecatedStatusVariantIsoluaSchema,
  type DeprecatedStatusVariantIsolua,
} from "./deprecated-status-variant-isolua.js";
import {
  provisioningTypeVariantKjntbbSchema,
  type ProvisioningTypeVariantKjntbb,
} from "./provisioning-type-variant-kjntbb.js";
import { typeFiltersSchema, type TypeFilters } from "./type-filters.js";
import { typeVariantFvirglSchema, type TypeVariantFvirgl } from "./type-variant-fvirgl.js";
import { visibilityVariantYbdihoSchema, type VisibilityVariantYbdiho } from "./visibility-variant-ybdiho.js";

export type ActionListTypesRequest = {
  /** @default "ListTypes" */
  action?: "ListTypes";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The scope at which the extensions are visible and usable in CloudFormation operations. Valid
   * values include: PRIVATE: Extensions that are visible and usable within this account and Region.
   * This includes: Private extensions you have registered in this account and Region. Public
   * extensions that you have activated in this account and Region. PUBLIC: Extensions that are
   * publicly visible and available to be activated within any Amazon Web Services account. This
   * includes extensions from Amazon Web Services and third-party publishers. The default is
   * PRIVATE.
   */
  visibility?: VisibilityVariantYbdiho;
  /**
   * For resource types, the provisioning behavior of the resource type. CloudFormation determines
   * the provisioning type during registration, based on the types of handlers in the schema handler
   * package submitted. Valid values include: FULLY_MUTABLE: The resource type includes an update
   * handler to process updates to the type during stack update operations. IMMUTABLE: The resource
   * type doesn't include an update handler, so the type can't be updated and must instead be
   * replaced during stack update operations. NON_PROVISIONABLE: The resource type doesn't include
   * create, read, and delete handlers, and
   */
  provisioningType?: ProvisioningTypeVariantKjntbb;
  /**
   * The deprecation status of the extension that you want to get summary information about. Valid
   * values include: LIVE: The extension is registered for use in CloudFormation operations.
   * DEPRECATED: The extension has been deregistered and can no longer be used in CloudFormation
   * operations.
   */
  deprecatedStatus?: DeprecatedStatusVariantIsolua;
  /** The type of extension. */
  type?: TypeVariantFvirgl;
  filters?: TypeFilters;
  /**
   * The maximum number of results to be returned with a single call. If the number of available
   * results exceeds this maximum, the response includes a NextToken value that you can assign to
   * the NextToken request parameter to get the next set of results.
   */
  maxResults?: number;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionListTypesRequestSchema: Schema<ActionListTypesRequest> = s.object<ActionListTypesRequest>(
  {
    action: s.defaulted(s.literal("ListTypes"), "ListTypes"),
    version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
    visibility: s.optional(s.lazy(() => visibilityVariantYbdihoSchema)),
    provisioningType: s.optional(s.lazy(() => provisioningTypeVariantKjntbbSchema)),
    deprecatedStatus: s.optional(s.lazy(() => deprecatedStatusVariantIsoluaSchema)),
    type: s.optional(s.lazy(() => typeVariantFvirglSchema)),
    filters: s.optional(s.lazy(() => typeFiltersSchema)),
    maxResults: s.optional(s.int()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      action: "Action",
      version: "Version",
      visibility: "Visibility",
      provisioningType: "ProvisioningType",
      deprecatedStatus: "DeprecatedStatus",
      type: "Type",
      filters: "Filters",
      maxResults: "MaxResults",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
