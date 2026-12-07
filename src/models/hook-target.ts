import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionAwsCloudFormationOperationsApiSchema,
  type ActionAwsCloudFormationOperationsApi,
} from "./action-aws-cloud-formation-operations-api.js";

export type HookTarget = {
  /** The target type. @default "RESOURCE" */
  targetType?: "RESOURCE";
  /** The target name, for example, AWS::S3::Bucket. */
  targetTypeName: string;
  /** The unique identifier of the Hook invocation target. */
  targetId: string;
  /** The action that invoked the Hook. */
  action: ActionAwsCloudFormationOperationsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hookTargetSchema: Schema<HookTarget> = s.object<HookTarget>(
  {
    targetType: s.defaulted(s.literal("RESOURCE"), "RESOURCE"),
    targetTypeName: s.string(),
    targetId: s.string(),
    action: actionAwsCloudFormationOperationsApiSchema,
    _keysMap: {
      targetType: "TargetType",
      targetTypeName: "TargetTypeName",
      targetId: "TargetId",
      action: "Action",
    },
  },
  { additionalProperties: s.json() },
);
