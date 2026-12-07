import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rollbackTriggerSchema, type RollbackTrigger } from "./rollback-trigger.js";

export type RollbackConfiguration = {
  /**
   * The triggers to monitor during stack creation or update actions. By default, CloudFormation
   * saves the rollback triggers specified for a stack and applies them to any subsequent update
   * operations for the stack, unless you specify otherwise. If you do specify rollback triggers for
   * this parameter, those triggers replace any list of triggers previously specified for the stack.
   * This means: To use the rollback triggers previously specified for this stack, if any, don't
   * specify this parameter. To specify new or updated rollback triggers, you must specify all the
   * triggers that you want used for this s
   */
  rollbackTriggers?: RollbackTrigger[];
  /**
   * The amount of time, in minutes, during which CloudFormation should monitor all the rollback
   * triggers after the stack creation or update operation deploys all necessary resources. The
   * default is 0 minutes. If you specify a monitoring period but don't specify any rollback
   * triggers, CloudFormation still waits the specified period of time before cleaning up old
   * resources after update operations. You can use this monitoring period to perform any manual
   * stack validation desired, and manually cancel the stack creation or update (using
   * CancelUpdateStack, for example) as necessary. If you specify 0 for
   */
  monitoringTimeInMinutes?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rollbackConfigurationSchema: Schema<RollbackConfiguration> = s.object<RollbackConfiguration>(
  {
    rollbackTriggers: s.optional(s.array(s.lazy(() => rollbackTriggerSchema))),
    monitoringTimeInMinutes: s.optional(s.int()),
    _keysMap: {
      rollbackTriggers: "RollbackTriggers",
      monitoringTimeInMinutes: "MonitoringTimeInMinutes",
    },
  },
  { additionalProperties: s.json() },
);
