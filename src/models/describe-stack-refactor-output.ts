import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  executionStatusAwsCloudFormationStackRefactorApiSchema,
  type ExecutionStatusAwsCloudFormationStackRefactorApi,
} from "./execution-status-aws-cloud-formation-stack-refactor-api.js";
import {
  statusAwsCloudFormationStackRefactorApiSchema,
  type StatusAwsCloudFormationStackRefactorApi,
} from "./status-aws-cloud-formation-stack-refactor-api.js";

export type DescribeStackRefactorOutput = {
  /** A description to help you identify the refactor. */
  description?: string;
  /** The ID associated with the stack refactor created from the CreateStackRefactor action. */
  stackRefactorId?: string;
  /** The unique ID for each stack. */
  stackIds?: string[];
  /**
   * The stack refactor execution operation status that's provided after calling the
   * ExecuteStackRefactor action.
   */
  executionStatus?: ExecutionStatusAwsCloudFormationStackRefactorApi;
  /** A detailed explanation for the stack refactor ExecutionStatus. */
  executionStatusReason?: string;
  /**
   * The stack refactor operation status that's provided after calling the CreateStackRefactor
   * action.
   */
  status?: StatusAwsCloudFormationStackRefactorApi;
  /** A detailed explanation for the stack refactor operation Status. */
  statusReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeStackRefactorOutputSchema: Schema<DescribeStackRefactorOutput> =
  s.object<DescribeStackRefactorOutput>(
    {
      description: s.optional(s.string()),
      stackRefactorId: s.optional(s.string()),
      stackIds: s.optional(s.array(s.string())),
      executionStatus: s.optional(s.lazy(() => executionStatusAwsCloudFormationStackRefactorApiSchema)),
      executionStatusReason: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusAwsCloudFormationStackRefactorApiSchema)),
      statusReason: s.optional(s.string()),
      _keysMap: {
        description: "Description",
        stackRefactorId: "StackRefactorId",
        stackIds: "StackIds",
        executionStatus: "ExecutionStatus",
        executionStatusReason: "ExecutionStatusReason",
        status: "Status",
        statusReason: "StatusReason",
      },
    },
    { additionalProperties: s.json() },
  );
