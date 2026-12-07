import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ScanFilter = {
  /**
   * An array of strings where each string represents an Amazon Web Services resource type you want
   * to scan. Each string defines the resource type using the format AWS::ServiceName::ResourceType,
   * for example, AWS::DynamoDB::Table. For the full list of supported resource types, see the
   * Resource type support table in the CloudFormation User Guide. To scan all resource types within
   * a service, you can use a wildcard, represented by an asterisk (*). You can place an asterisk at
   * only the end of the string, for example, AWS::S3::*.
   */
  types?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scanFilterSchema: Schema<ScanFilter> = s.object<ScanFilter>(
  {
    types: s.optional(s.array(s.string())),
    _keysMap: {
      types: "Types",
    },
  },
  { additionalProperties: s.json() },
);
