import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  executionStatusStackRefactorSummarySchema,
  type ExecutionStatusStackRefactorSummary,
} from "./execution-status-stack-refactor-summary.js";
import {
  statusAwsCloudFormationStackRefactorApiSchema,
  type StatusAwsCloudFormationStackRefactorApi,
} from "./status-aws-cloud-formation-stack-refactor-api.js";

export type StackRefactorSummary = {
  /** The ID associated with the stack refactor created from the CreateStackRefactor action. */
  stackRefactorId?: string;
  /** A description to help you identify the refactor. */
  description?: string;
  /** The operation status that's provided after calling the ExecuteStackRefactor action. */
  executionStatus?: ExecutionStatusStackRefactorSummary;
  /** A detailed explanation for the stack refactor ExecutionStatus. */
  executionStatusReason?: string;
  /**
   * The stack refactor operation status that's provided after calling the CreateStackRefactor
   * action.
   */
  status?: StatusAwsCloudFormationStackRefactorApi;
  /** A detailed explanation for the stack refactor Status. */
  statusReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stackRefactorSummarySchema: Schema<StackRefactorSummary> = s.object<StackRefactorSummary>(
  {
    stackRefactorId: s.optional(s.string()),
    description: s.optional(s.string()),
    executionStatus: s.optional(s.lazy(() => executionStatusStackRefactorSummarySchema)),
    executionStatusReason: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAwsCloudFormationStackRefactorApiSchema)),
    statusReason: s.optional(s.string()),
    _keysMap: {
      stackRefactorId: "StackRefactorId",
      description: "Description",
      executionStatus: "ExecutionStatus",
      executionStatusReason: "ExecutionStatusReason",
      status: "Status",
      statusReason: "StatusReason",
    },
  },
  { additionalProperties: s.json() },
);
