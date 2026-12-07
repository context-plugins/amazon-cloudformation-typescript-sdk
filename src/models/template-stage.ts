import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * For templates that include transforms, the stage of the template that CloudFormation returns. To
 * get the user-submitted template, specify Original. To get the template after CloudFormation has
 * processed all transforms, specify Processed. If the template doesn't include transforms, Original
 * and Processed return the same template. By default, CloudFormation specifies Processed.
 */
export const TemplateStage = {
  Original: "Original",
  Processed: "Processed",
} as const;
export type TemplateStage = (typeof TemplateStage)[keyof typeof TemplateStage] | (string & {});

export const templateStageSchema: EnumSchema<TemplateStage> = s.enumOf<TemplateStage>(TemplateStage);
