import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { templateStageSchema, type TemplateStage } from "./template-stage.js";

export type ActionGetTemplateRequest = {
  /** @default "GetTemplate" */
  action?: "GetTemplate";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The name or the unique stack ID that's associated with the stack, which aren't always
   * interchangeable: Running stacks: You can specify either the stack's name or its unique stack
   * ID. Deleted stacks: You must specify the unique stack ID.
   */
  stackName?: string;
  /**
   * The name or Amazon Resource Name (ARN) of a change set for which CloudFormation returns the
   * associated template. If you specify a name, you must also specify the StackName.
   */
  changeSetName?: string;
  /**
   * For templates that include transforms, the stage of the template that CloudFormation returns.
   * To get the user-submitted template, specify Original. To get the template after CloudFormation
   * has processed all transforms, specify Processed. If the template doesn't include transforms,
   * Original and Processed return the same template. By default, CloudFormation specifies
   * Processed.
   */
  templateStage?: TemplateStage;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionGetTemplateRequestSchema: Schema<ActionGetTemplateRequest> =
  s.object<ActionGetTemplateRequest>(
    {
      action: s.defaulted(s.literal("GetTemplate"), "GetTemplate"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackName: s.optional(s.string()),
      changeSetName: s.optional(s.string()),
      templateStage: s.optional(s.lazy(() => templateStageSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackName: "StackName",
        changeSetName: "ChangeSetName",
        templateStage: "TemplateStage",
      },
    },
    { additionalProperties: s.json() },
  );
