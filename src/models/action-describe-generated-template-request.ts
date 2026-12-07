import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribeGeneratedTemplateRequest = {
  /** @default "DescribeGeneratedTemplate" */
  action?: "DescribeGeneratedTemplate";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The name or Amazon Resource Name (ARN) of a generated template. */
  generatedTemplateName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeGeneratedTemplateRequestSchema: Schema<ActionDescribeGeneratedTemplateRequest> =
  s.object<ActionDescribeGeneratedTemplateRequest>(
    {
      action: s.defaulted(s.literal("DescribeGeneratedTemplate"), "DescribeGeneratedTemplate"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      generatedTemplateName: s.string(),
      _keysMap: {
        action: "Action",
        version: "Version",
        generatedTemplateName: "GeneratedTemplateName",
      },
    },
    { additionalProperties: s.json() },
  );
