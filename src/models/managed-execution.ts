import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ManagedExecution = {
  /**
   * When true, CloudFormation performs non-conflicting operations concurrently and queues
   * conflicting operations. After conflicting operations finish, CloudFormation starts queued
   * operations in request order. If there are already running or queued operations, CloudFormation
   * queues all incoming operations even if they are non-conflicting. You can't modify your
   * StackSet's execution configuration while there are running or queued operations for that
   * StackSet. When false (default), StackSets performs one operation at a time in request order.
   */
  active?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const managedExecutionSchema: Schema<ManagedExecution> = s.object<ManagedExecution>(
  {
    active: s.optional(s.boolean()),
    _keysMap: {
      active: "Active",
    },
  },
  { additionalProperties: s.json() },
);
