import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type that will be evaluated in the StackRefactorAction. The following are potential Entity
 * types: Stack Resource
 */
export const Entity = {
  Resource: "RESOURCE",
  Stack: "STACK",
} as const;
export type Entity = (typeof Entity)[keyof typeof Entity] | (string & {});

export const entitySchema: EnumSchema<Entity> = s.enumOf<Entity>(Entity);
