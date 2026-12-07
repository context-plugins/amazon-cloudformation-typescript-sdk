import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { callAsVariantLzhhnhSchema, type CallAsVariantLzhhnh } from "./call-as-variant-lzhhnh.js";
import { templateSummaryConfigSchema, type TemplateSummaryConfig } from "./template-summary-config.js";

export type ActionGetTemplateSummaryRequest = {
  /** @default "GetTemplateSummary" */
  action?: "GetTemplateSummary";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * Structure that contains the template body with a minimum length of 1 byte and a maximum length
   * of 51,200 bytes. Conditional: You must specify only one of the following parameters: StackName,
   * StackSetName, TemplateBody, or TemplateURL.
   */
  templateBody?: string;
  /**
   * The URL of a file that contains the template body. The URL must point to a template (max size:
   * 1 MB) that's located in an Amazon S3 bucket or a Systems Manager document. The location for an
   * Amazon S3 bucket must start with https://. Conditional: You must specify only one of the
   * following parameters: StackName, StackSetName, TemplateBody, or TemplateURL.
   */
  templateUrl?: string;
  /**
   * The name or the stack ID that's associated with the stack, which aren't always interchangeable.
   * For running stacks, you can specify either the stack's name or its unique stack ID. For deleted
   * stack, you must specify the unique stack ID. Conditional: You must specify only one of the
   * following parameters: StackName, StackSetName, TemplateBody, or TemplateURL.
   */
  stackName?: string;
  /**
   * The name or unique ID of the StackSet from which the stack was created. Conditional: You must
   * specify only one of the following parameters: StackName, StackSetName, TemplateBody, or
   * TemplateURL.
   */
  stackSetName?: string;
  /**
   * [Service-managed permissions] Specifies whether you are acting as an account administrator in
   * the organization's management account or as a delegated administrator in a member account. By
   * default, SELF is specified. Use SELF for StackSets with self-managed permissions. If you are
   * signed in to the management account, specify SELF. If you are signed in to a delegated
   * administrator account, specify DELEGATED_ADMIN. Your Amazon Web Services account must be
   * registered as a delegated administrator in the management account. For more information, see
   * Register a delegated administrator in the CloudFor
   */
  callAs?: CallAsVariantLzhhnh;
  templateSummaryConfig?: TemplateSummaryConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetTemplateSummaryRequestSchema: Schema<ActionGetTemplateSummaryRequest> =
  s.object<ActionGetTemplateSummaryRequest>(
    {
      action: s.defaulted(s.literal("GetTemplateSummary"), "GetTemplateSummary"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      templateBody: s.optional(s.string()),
      templateUrl: s.optional(s.string()),
      stackName: s.optional(s.string()),
      stackSetName: s.optional(s.string()),
      callAs: s.optional(s.lazy(() => callAsVariantLzhhnhSchema)),
      templateSummaryConfig: s.optional(s.lazy(() => templateSummaryConfigSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        templateBody: "TemplateBody",
        templateUrl: "TemplateURL",
        stackName: "StackName",
        stackSetName: "StackSetName",
        callAs: "CallAs",
        templateSummaryConfig: "TemplateSummaryConfig",
      },
    },
    { additionalProperties: s.json() },
  );
