import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categorySchema, type Category } from "./category.js";

export type TypeFilters = {
  /**
   * The category of extensions to return. REGISTERED: Private extensions that have been registered
   * for this account and Region. ACTIVATED: Public extensions that have been activated for this
   * account and Region. THIRD_PARTY: Extensions available for use from publishers other than
   * Amazon. This includes: Private extensions registered in the account. Public extensions from
   * publishers other than Amazon, whether activated or not. AWS_TYPES: Extensions available for use
   * from Amazon.
   */
  category?: Category;
  /**
   * The id of the publisher of the extension. Extensions published by Amazon aren't assigned a
   * publisher ID. Use the AWS_TYPES category to specify a list of types published by Amazon.
   */
  publisherId?: string;
  /** A prefix to use as a filter for results. */
  typeNamePrefix?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const typeFiltersSchema: Schema<TypeFilters> = s.object<TypeFilters>(
  {
    category: s.optional(s.lazy(() => categorySchema)),
    publisherId: s.optional(s.string()),
    typeNamePrefix: s.optional(s.string()),
    _keysMap: {
      category: "Category",
      publisherId: "PublisherId",
      typeNamePrefix: "TypeNamePrefix",
    },
  },
  { additionalProperties: s.json() },
);
