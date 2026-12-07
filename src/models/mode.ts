import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies the deployment mode for the stack operation. Possible values are: STANDARD - Use the
 * standard deployment behavior, ensuring resources are ready to serve traffic before completing the
 * operation. This is the default. You do not need to specify this value explicitly. EXPRESS -
 * Complete the stack operation when resource configuration is applied, without waiting for
 * resources to become ready to serve traffic. Resources continue becoming ready in the background.
 */
export const Mode = {
  Standard: "STANDARD",
  Express: "EXPRESS",
} as const;
export type Mode = (typeof Mode)[keyof typeof Mode] | (string & {});

export const modeSchema: EnumSchema<Mode> = s.enumOf<Mode>(Mode);
