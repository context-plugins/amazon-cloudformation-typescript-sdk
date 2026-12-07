import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * For the Modify action, indicates whether CloudFormation will replace the resource by creating a
 * new one and deleting the old one. This value depends on the value of the RequiresRecreation
 * property in the ResourceTargetDefinition structure. For example, if the RequiresRecreation field
 * is Always and the Evaluation field is Static, Replacement is True. If the RequiresRecreation
 * field is Always and the Evaluation field is Dynamic, Replacement is Conditional. If you have
 * multiple changes with different RequiresRecreation values, the Replacement value depends on the
 * change with the most impact. A Re
 */
export const Replacement = {
  True: "True",
  False: "False",
  Conditional: "Conditional",
} as const;
export type Replacement = (typeof Replacement)[keyof typeof Replacement] | (string & {});

export const replacementSchema: EnumSchema<Replacement> = s.enumOf<Replacement>(Replacement);
