import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  registrationStatusFilterSchema,
  type RegistrationStatusFilter,
} from "./registration-status-filter.js";
import { typeVariantHqnqrwSchema, type TypeVariantHqnqrw } from "./type-variant-hqnqrw.js";

export type ActionListTypeRegistrationsRequest = {
  /** @default "ListTypeRegistrations" */
  action?: "ListTypeRegistrations";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The kind of extension. Conditional: You must specify either TypeName and Type, or Arn. */
  type?: TypeVariantHqnqrw;
  /** The name of the extension. Conditional: You must specify either TypeName and Type, or Arn. */
  typeName?: string;
  /**
   * The Amazon Resource Name (ARN) of the extension. Conditional: You must specify either TypeName
   * and Type, or Arn.
   */
  typeArn?: string;
  /** The current status of the extension registration request. The default is IN_PROGRESS. */
  registrationStatusFilter?: RegistrationStatusFilter;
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

export const actionListTypeRegistrationsRequestSchema: Schema<ActionListTypeRegistrationsRequest> =
  s.object<ActionListTypeRegistrationsRequest>(
    {
      action: s.defaulted(s.literal("ListTypeRegistrations"), "ListTypeRegistrations"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      type: s.optional(s.lazy(() => typeVariantHqnqrwSchema)),
      typeName: s.optional(s.string()),
      typeArn: s.optional(s.string()),
      registrationStatusFilter: s.optional(s.lazy(() => registrationStatusFilterSchema)),
      maxResults: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        type: "Type",
        typeName: "TypeName",
        typeArn: "TypeArn",
        registrationStatusFilter: "RegistrationStatusFilter",
        maxResults: "MaxResults",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
