import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusHookcompletesucceededSchema,
  type StatusHookcompletesucceeded,
} from "./status-hookcompletesucceeded.js";
import { targetTypeChangesetSchema, type TargetTypeChangeset } from "./target-type-changeset.js";

export type ActionListHookResultsRequest = {
  /** @default "ListHookResults" */
  action?: "ListHookResults";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * Filters results by target type. Currently, only CHANGE_SET and CLOUD_CONTROL are supported
   * filter options. Required when TargetId is specified and cannot be used otherwise.
   */
  targetType?: TargetTypeChangeset;
  /**
   * Filters results by the unique identifier of the target the Hook was invoked against. For change
   * sets, this is the change set ARN. When the target is a Cloud Control API operation, this value
   * must be the HookRequestToken returned by the Cloud Control API request. For more information on
   * the HookRequestToken, see ProgressEvent. Required when TargetType is specified and cannot be
   * used otherwise.
   */
  targetId?: string;
  /** Filters results by the ARN of the Hook. Can be used alone or in combination with Status. */
  typeArn?: string;
  /**
   * Filters results by the status of Hook invocations. Can only be used in combination with
   * TypeArn. Valid values are: HOOK_IN_PROGRESS: The Hook is currently running.
   * HOOK_COMPLETE_SUCCEEDED: The Hook completed successfully. HOOK_COMPLETE_FAILED: The Hook
   * completed but failed validation. HOOK_FAILED: The Hook encountered an error during execution.
   */
  status?: StatusHookcompletesucceeded;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionListHookResultsRequestSchema: Schema<ActionListHookResultsRequest> =
  s.object<ActionListHookResultsRequest>(
    {
      action: s.defaulted(s.literal("ListHookResults"), "ListHookResults"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      targetType: s.optional(s.lazy(() => targetTypeChangesetSchema)),
      targetId: s.optional(s.string()),
      typeArn: s.optional(s.string()),
      status: s.optional(s.lazy(() => statusHookcompletesucceededSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        targetType: "TargetType",
        targetId: "TargetId",
        typeArn: "TypeArn",
        status: "Status",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
