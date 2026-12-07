import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  changeSetHookResourceTargetDetailsSchema,
  type ChangeSetHookResourceTargetDetails,
} from "./change-set-hook-resource-target-details.js";
import { targetTypeSchema, type TargetType } from "./target-type.js";

export type ChangeSetHookTargetDetails = {
  /** The Hook target type. */
  targetType?: TargetType;
  resourceTargetDetails?: ChangeSetHookResourceTargetDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const changeSetHookTargetDetailsSchema: Schema<ChangeSetHookTargetDetails> =
  s.object<ChangeSetHookTargetDetails>(
    {
      targetType: s.optional(s.lazy(() => targetTypeSchema)),
      resourceTargetDetails: s.optional(s.lazy(() => changeSetHookResourceTargetDetailsSchema)),
      _keysMap: {
        targetType: "TargetType",
        resourceTargetDetails: "ResourceTargetDetails",
      },
    },
    { additionalProperties: s.json() },
  );
