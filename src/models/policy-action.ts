import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The action that will be taken on the physical resource when the change set is executed. Delete
 * The resource will be deleted. Retain The resource will be retained. Snapshot The resource will
 * have a snapshot taken. ReplaceAndDelete The resource will be replaced and then deleted.
 * ReplaceAndRetain The resource will be replaced and then retained. ReplaceAndSnapshot The resource
 * will be replaced and then have a snapshot taken.
 */
export const PolicyAction = {
  Delete: "Delete",
  Retain: "Retain",
  Snapshot: "Snapshot",
  ReplaceAndDelete: "ReplaceAndDelete",
  ReplaceAndRetain: "ReplaceAndRetain",
  ReplaceAndSnapshot: "ReplaceAndSnapshot",
} as const;
export type PolicyAction = (typeof PolicyAction)[keyof typeof PolicyAction] | (string & {});

export const policyActionSchema: EnumSchema<PolicyAction> = s.enumOf<PolicyAction>(PolicyAction);
