import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { concurrencyModeSchema, type ConcurrencyMode } from "./concurrency-mode.js";
import { regionConcurrencyTypeSchema, type RegionConcurrencyType } from "./region-concurrency-type.js";

export type StackSetOperationPreferences = {
  /**
   * The concurrency type of deploying StackSets operations in Regions, could be in parallel or one
   * Region at a time.
   */
  regionConcurrencyType?: RegionConcurrencyType;
  /** The order of the Regions where you want to perform the stack operation. */
  regionOrder?: string[];
  /**
   * The number of accounts per Region this operation can fail in before CloudFormation stops the
   * operation in that Region. If the operation is stopped in a Region, CloudFormation doesn't
   * attempt the operation in any subsequent Regions. You can specify either FailureToleranceCount
   * or FailureTolerancePercentage, but not both. By default, 0 is specified.
   */
  failureToleranceCount?: number;
  /**
   * The percentage of accounts per Region this stack operation can fail in before CloudFormation
   * stops the operation in that Region. If the operation is stopped in a Region, CloudFormation
   * doesn't attempt the operation in any subsequent Regions. When calculating the number of
   * accounts based on the specified percentage, CloudFormation rounds down to the next whole
   * number. You can specify either FailureToleranceCount or FailureTolerancePercentage, but not
   * both. By default, 0 is specified.
   */
  failureTolerancePercentage?: number;
  /**
   * The maximum number of accounts in which to perform this operation at one time. This can depend
   * on the value of FailureToleranceCount depending on your ConcurrencyMode. MaxConcurrentCount is
   * at most one more than the FailureToleranceCount if you're using STRICT_FAILURE_TOLERANCE. Note
   * that this setting lets you specify the maximum for operations. For large deployments, under
   * certain circumstances the actual number of accounts acted upon concurrently may be lower due to
   * service throttling. You can specify either MaxConcurrentCount or MaxConcurrentPercentage, but
   * not both. By default, 1 is specif
   */
  maxConcurrentCount?: number;
  /**
   * The maximum percentage of accounts in which to perform this operation at one time. When
   * calculating the number of accounts based on the specified percentage, CloudFormation rounds
   * down to the next whole number. This is true except in cases where rounding down would result is
   * zero. In this case, CloudFormation sets the number as one instead. Note that this setting lets
   * you specify the maximum for operations. For large deployments, under certain circumstances the
   * actual number of accounts acted upon concurrently may be lower due to service throttling. You
   * can specify either MaxConcurrentCount or
   */
  maxConcurrentPercentage?: number;
  /**
   * Specifies how the concurrency level behaves during the operation execution.
   * STRICT_FAILURE_TOLERANCE: This option dynamically lowers the concurrency level to ensure the
   * number of failed accounts never exceeds the value of FailureToleranceCount +1. The initial
   * actual concurrency is set to the lower of either the value of the MaxConcurrentCount, or the
   * value of FailureToleranceCount +1. The actual concurrency is then reduced proportionally by the
   * number of failures. This is the default behavior. If failure tolerance or Maximum concurrent
   * accounts are set to percentages, the behavior is similar.
   */
  concurrencyMode?: ConcurrencyMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stackSetOperationPreferencesSchema: Schema<StackSetOperationPreferences> =
  s.object<StackSetOperationPreferences>(
    {
      regionConcurrencyType: s.optional(s.lazy(() => regionConcurrencyTypeSchema)),
      regionOrder: s.optional(s.array(s.string())),
      failureToleranceCount: s.optional(s.int()),
      failureTolerancePercentage: s.optional(s.int()),
      maxConcurrentCount: s.optional(s.int()),
      maxConcurrentPercentage: s.optional(s.int()),
      concurrencyMode: s.optional(s.lazy(() => concurrencyModeSchema)),
      _keysMap: {
        regionConcurrencyType: "RegionConcurrencyType",
        regionOrder: "RegionOrder",
        failureToleranceCount: "FailureToleranceCount",
        failureTolerancePercentage: "FailureTolerancePercentage",
        maxConcurrentCount: "MaxConcurrentCount",
        maxConcurrentPercentage: "MaxConcurrentPercentage",
        concurrencyMode: "ConcurrencyMode",
      },
    },
    { additionalProperties: s.json() },
  );
