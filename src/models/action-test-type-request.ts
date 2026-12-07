import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeVariantSjqdnsSchema, type TypeVariantSjqdns } from "./type-variant-sjqdns.js";

export type ActionTestTypeRequest = {
  /** @default "TestType" */
  action?: "TestType";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The Amazon Resource Name (ARN) of the extension. Conditional: You must specify Arn, or TypeName
   * and Type.
   */
  arn?: string;
  /** The type of the extension to test. Conditional: You must specify Arn, or TypeName and Type. */
  type?: TypeVariantSjqdns;
  /** The name of the extension to test. Conditional: You must specify Arn, or TypeName and Type. */
  typeName?: string;
  /**
   * The version of the extension to test. You can specify the version id with either Arn, or with
   * TypeName and Type. If you don't specify a version, CloudFormation uses the default version of
   * the extension in this account and Region for testing.
   */
  versionId?: string;
  /**
   * The S3 bucket to which CloudFormation delivers the contract test execution logs. CloudFormation
   * delivers the logs by the time contract testing has completed and the extension has been
   * assigned a test type status of PASSED or FAILED. The user calling TestType must be able to
   * access items in the specified S3 bucket. Specifically, the user needs the following
   * permissions: GetObject PutObject For more information, see Actions, Resources, and Condition
   * Keys for Amazon S3 in the Identity and Access Management User Guide.
   */
  logDeliveryBucket?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionTestTypeRequestSchema: Schema<ActionTestTypeRequest> = s.object<ActionTestTypeRequest>(
  {
    action: s.defaulted(s.literal("TestType"), "TestType"),
    version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
    arn: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeVariantSjqdnsSchema)),
    typeName: s.optional(s.string()),
    versionId: s.optional(s.string()),
    logDeliveryBucket: s.optional(s.string()),
    _keysMap: {
      action: "Action",
      version: "Version",
      arn: "Arn",
      type: "Type",
      typeName: "TypeName",
      versionId: "VersionId",
      logDeliveryBucket: "LogDeliveryBucket",
    },
  },
  { additionalProperties: s.json() },
);
