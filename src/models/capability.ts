import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Capability = {
  CapabilityIam: "CAPABILITY_IAM",
  CapabilityNamedIam: "CAPABILITY_NAMED_IAM",
  CapabilityAutoExpand: "CAPABILITY_AUTO_EXPAND",
} as const;
export type Capability = (typeof Capability)[keyof typeof Capability] | (string & {});

export const capabilitySchema: EnumSchema<Capability> = s.enumOf<Capability>(Capability);
