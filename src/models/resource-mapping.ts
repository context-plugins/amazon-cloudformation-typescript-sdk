import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceLocationSchema, type ResourceLocation } from "./resource-location.js";

export type ResourceMapping = {
  source: ResourceLocation;
  destination: ResourceLocation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceMappingSchema: Schema<ResourceMapping> = s.object<ResourceMapping>(
  {
    source: resourceLocationSchema,
    destination: resourceLocationSchema,
    _keysMap: {
      source: "Source",
      destination: "Destination",
    },
  },
  { additionalProperties: s.json() },
);
