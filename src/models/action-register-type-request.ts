import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { loggingConfigSchema, type LoggingConfig } from "./logging-config.js";
import { typeVariantZxrhxoSchema, type TypeVariantZxrhxo } from "./type-variant-zxrhxo.js";

export type ActionRegisterTypeRequest = {
  /** @default "RegisterType" */
  action?: "RegisterType";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The kind of extension. */
  type?: TypeVariantZxrhxo;
  /**
   * The name of the extension being registered. We suggest that extension names adhere to the
   * following patterns: For resource types, company_or_organization::service::type. For modules,
   * company_or_organization::service::type::MODULE. For Hooks, MyCompany::Testing::MyTestHook. The
   * following organization namespaces are reserved and can't be used in your extension names: Alexa
   * AMZN Amazon AWS Custom Dev
   */
  typeName: string;
  /**
   * A URL to the S3 bucket that contains the extension project package that contains the necessary
   * files for the extension you want to register. For information about generating a schema handler
   * package for the extension you want to register, see submit in the CloudFormation Command Line
   * Interface (CLI) User Guide. The user registering the extension must be able to access the
   * package in the S3 bucket. That's, the user needs to have GetObject permissions for the schema
   * handler package. For more information, see Actions, Resources, and Condition Keys for Amazon S3
   * in the Identity and Access Manageme
   */
  schemaHandlerPackage: string;
  loggingConfig?: LoggingConfig;
  /**
   * The Amazon Resource Name (ARN) of the IAM role for CloudFormation to assume when invoking the
   * extension. For CloudFormation to assume the specified execution role, the role must contain a
   * trust relationship with the CloudFormation service principal
   * (resources.cloudformation.amazonaws.com). For more information about adding trust
   * relationships, see Modifying a role trust policy in the Identity and Access Management User
   * Guide. If your extension calls Amazon Web Services APIs in any of its handlers, you must create
   * an IAM execution role that includes the necessary permissions to call those Amazo
   */
  executionRoleArn?: string;
  /**
   * A unique identifier that acts as an idempotency key for this registration request. Specifying a
   * client request token prevents CloudFormation from generating more than one version of an
   * extension from the same registration request, even if the request is submitted multiple times.
   */
  clientRequestToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionRegisterTypeRequestSchema: Schema<ActionRegisterTypeRequest> =
  s.object<ActionRegisterTypeRequest>(
    {
      action: s.defaulted(s.literal("RegisterType"), "RegisterType"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      type: s.optional(s.lazy(() => typeVariantZxrhxoSchema)),
      typeName: s.string(),
      schemaHandlerPackage: s.string(),
      loggingConfig: s.optional(s.lazy(() => loggingConfigSchema)),
      executionRoleArn: s.optional(s.string()),
      clientRequestToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        type: "Type",
        typeName: "TypeName",
        schemaHandlerPackage: "SchemaHandlerPackage",
        loggingConfig: "LoggingConfig",
        executionRoleArn: "ExecutionRoleArn",
        clientRequestToken: "ClientRequestToken",
      },
    },
    { additionalProperties: s.json() },
  );
