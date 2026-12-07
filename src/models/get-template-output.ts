import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stagesAvailableSchema, type StagesAvailable } from "./stages-available.js";

export type GetTemplateOutput = {
  /**
   * Structure that contains the template body. CloudFormation returns the same template that was
   * used when the stack was created.
   */
  templateBody?: string;
  /**
   * The stage of the template that you can retrieve. For stacks, the Original and Processed
   * templates are always available. For change sets, the Original template is always available.
   * After CloudFormation finishes creating the change set, the Processed template becomes
   * available.
   */
  stagesAvailable?: StagesAvailable[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTemplateOutputSchema: Schema<GetTemplateOutput> = s.object<GetTemplateOutput>(
  {
    templateBody: s.optional(s.string()),
    stagesAvailable: s.optional(s.array(s.lazy(() => stagesAvailableSchema))),
    _keysMap: {
      templateBody: "TemplateBody",
      stagesAvailable: "StagesAvailable",
    },
  },
  { additionalProperties: s.json() },
);
