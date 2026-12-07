import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  nameAwsCloudFormationStackInstanceApiSchema,
  type NameAwsCloudFormationStackInstanceApi,
} from "./name-aws-cloud-formation-stack-instance-api.js";

export type StackInstanceFilter = {
  /** The type of filter to apply. */
  name?: NameAwsCloudFormationStackInstanceApi;
  /** The status to filter by. */
  values?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stackInstanceFilterSchema: Schema<StackInstanceFilter> = s.object<StackInstanceFilter>(
  {
    name: s.optional(s.lazy(() => nameAwsCloudFormationStackInstanceApiSchema)),
    values: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
