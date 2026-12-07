import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceLocation = {
  /** The name associated with the stack. */
  stackName: string;
  /** The logical name of the resource specified in the template. */
  logicalResourceId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceLocationSchema: Schema<ResourceLocation> = s.object<ResourceLocation>(
  {
    stackName: s.string(),
    logicalResourceId: s.string(),
    _keysMap: {
      stackName: "StackName",
      logicalResourceId: "LogicalResourceId",
    },
  },
  { additionalProperties: s.json() },
);
