import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RollbackTrigger = {
  /**
   * The Amazon Resource Name (ARN) of the rollback trigger. If a specified trigger is missing, the
   * entire stack operation fails and is rolled back.
   */
  arn: string;
  /**
   * The resource type of the rollback trigger. Specify either AWS::CloudWatch::Alarm or
   * AWS::CloudWatch::CompositeAlarm resource types.
   */
  type: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rollbackTriggerSchema: Schema<RollbackTrigger> = s.object<RollbackTrigger>(
  {
    arn: s.string(),
    type: s.string(),
    _keysMap: {
      arn: "Arn",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
