import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stackResourceSchema, type StackResource } from "./stack-resource.js";

export type DescribeStackResourcesOutput = {
  /** A list of StackResource structures. */
  stackResources?: StackResource[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeStackResourcesOutputSchema: Schema<DescribeStackResourcesOutput> =
  s.object<DescribeStackResourcesOutput>(
    {
      stackResources: s.optional(s.array(s.lazy(() => stackResourceSchema))),
      _keysMap: {
        stackResources: "StackResources",
      },
    },
    { additionalProperties: s.json() },
  );
