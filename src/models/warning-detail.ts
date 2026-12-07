import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeAwsCloudFormationGeneratedTemplateApiSchema,
  type TypeAwsCloudFormationGeneratedTemplateApi,
} from "./type-aws-cloud-formation-generated-template-api.js";
import { warningPropertySchema, type WarningProperty } from "./warning-property.js";

export type WarningDetail = {
  /**
   * The type of this warning. For more information, see Resolve write-only properties in the
   * CloudFormation User Guide. MUTUALLY_EXCLUSIVE_PROPERTIES - The resource requires
   * mutually-exclusive write-only properties. The IaC generator selects one set of mutually
   * exclusive properties and converts the included properties into parameters. The parameter names
   * have a suffix OneOf and the parameter descriptions indicate that the corresponding property can
   * be replaced with other exclusive properties. UNSUPPORTED_PROPERTIES - Unsupported properties
   * are present in the resource. One example of unsupported pr
   */
  type?: TypeAwsCloudFormationGeneratedTemplateApi;
  /** The properties of the resource that are impacted by this warning. */
  properties?: WarningProperty[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const warningDetailSchema: Schema<WarningDetail> = s.object<WarningDetail>(
  {
    type: s.optional(s.lazy(() => typeAwsCloudFormationGeneratedTemplateApiSchema)),
    properties: s.optional(s.array(s.lazy(() => warningPropertySchema))),
    _keysMap: {
      type: "Type",
      properties: "Properties",
    },
  },
  { additionalProperties: s.json() },
);
