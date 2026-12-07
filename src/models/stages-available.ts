import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StagesAvailable = {
  Original: "Original",
  Processed: "Processed",
} as const;
export type StagesAvailable = (typeof StagesAvailable)[keyof typeof StagesAvailable] | (string & {});

export const stagesAvailableSchema: EnumSchema<StagesAvailable> = s.enumOf<StagesAvailable>(StagesAvailable);
