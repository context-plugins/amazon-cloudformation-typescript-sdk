import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the action of the resource. */
export const ResourceAction = {
  Add: "Add",
  Modify: "Modify",
  Remove: "Remove",
  Import: "Import",
  Dynamic: "Dynamic",
  SyncWithActual: "SyncWithActual",
} as const;
export type ResourceAction = (typeof ResourceAction)[keyof typeof ResourceAction] | (string & {});

export const resourceActionSchema: EnumSchema<ResourceAction> = s.enumOf<ResourceAction>(ResourceAction);
