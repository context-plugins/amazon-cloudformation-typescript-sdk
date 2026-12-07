import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action that CloudFormation takes on the resource, such as Add (adds a new resource), Modify
 * (changes a resource), Remove (deletes a resource), Import (imports a resource), Dynamic (exact
 * action for the resource can't be determined), or SyncWithActual (resource will not be changed,
 * only CloudFormation metadata will change).
 */
export const Action = {
  Add: "Add",
  Modify: "Modify",
  Remove: "Remove",
  Import: "Import",
  Dynamic: "Dynamic",
  SyncWithActual: "SyncWithActual",
} as const;
export type Action = (typeof Action)[keyof typeof Action] | (string & {});

export const actionSchema: EnumSchema<Action> = s.enumOf<Action>(Action);
