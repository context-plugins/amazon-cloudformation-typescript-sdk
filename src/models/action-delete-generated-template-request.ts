import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDeleteGeneratedTemplateRequest = {
  /** @default "DeleteGeneratedTemplate" */
  action?: "DeleteGeneratedTemplate";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The name or Amazon Resource Name (ARN) of a generated template. */
  generatedTemplateName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDeleteGeneratedTemplateRequestSchema: Schema<ActionDeleteGeneratedTemplateRequest> =
  s.object<ActionDeleteGeneratedTemplateRequest>(
    {
      action: s.defaulted(s.literal("DeleteGeneratedTemplate"), "DeleteGeneratedTemplate"),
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
