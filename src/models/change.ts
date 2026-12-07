import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceChangeSchema, type ResourceChange } from "./resource-change.js";
import { typeSchema, type Type } from "./type.js";

export type Change = {
  /** The type of entity that CloudFormation changes. Resource This change is for a resource. */
  type?: Type;
  /**
   * Is either null, if no Hooks invoke for the resource, or contains the number of Hooks that will
   * invoke for the resource.
   */
  hookInvocationCount?: number;
  resourceChange?: ResourceChange;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const changeSchema: Schema<Change> = s.object<Change>(
  {
    type: s.optional(s.lazy(() => typeSchema)),
    hookInvocationCount: s.optional(s.int()),
    resourceChange: s.optional(s.lazy(() => resourceChangeSchema)),
    _keysMap: {
      type: "Type",
      hookInvocationCount: "HookInvocationCount",
      resourceChange: "ResourceChange",
    },
  },
  { additionalProperties: s.json() },
);
