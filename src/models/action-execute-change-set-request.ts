import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionExecuteChangeSetRequest = {
  /** @default "ExecuteChangeSet" */
  action?: "ExecuteChangeSet";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The name or Amazon Resource Name (ARN) of the change set that you want use to update the
   * specified stack.
   */
  changeSetName: string;
  /**
   * If you specified the name of a change set, specify the stack name or Amazon Resource Name (ARN)
   * that's associated with the change set you want to execute.
   */
  stackName?: string;
  /**
   * A unique identifier for this ExecuteChangeSet request. Specify this token if you plan to retry
   * requests so that CloudFormation knows that you're not attempting to execute a change set to
   * update a stack with the same name. You might retry ExecuteChangeSet requests to ensure that
   * CloudFormation successfully received them.
   */
  clientRequestToken?: string;
  /**
   * Preserves the state of previously provisioned resources when an operation fails. This parameter
   * can't be specified when the OnStackFailure parameter to the CreateChangeSet API operation was
   * specified. True - if the stack creation fails, do nothing. This is equivalent to specifying
   * DO_NOTHING for the OnStackFailure parameter to the CreateChangeSet API operation. False - if
   * the stack creation fails, roll back the stack. This is equivalent to specifying ROLLBACK for
   * the OnStackFailure parameter to the CreateChangeSet API operation. Default: True
   */
  disableRollback?: boolean;
  /**
   * When set to true, newly created resources are deleted when the operation rolls back. This
   * includes newly created resources marked with a deletion policy of Retain. Default: false
   */
  retainExceptOnCreate?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionExecuteChangeSetRequestSchema: Schema<ActionExecuteChangeSetRequest> =
  s.object<ActionExecuteChangeSetRequest>(
    {
      action: s.defaulted(s.literal("ExecuteChangeSet"), "ExecuteChangeSet"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      changeSetName: s.string(),
      stackName: s.optional(s.string()),
      clientRequestToken: s.optional(s.string()),
      disableRollback: s.optional(s.boolean()),
      retainExceptOnCreate: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        changeSetName: "ChangeSetName",
        stackName: "StackName",
        clientRequestToken: "ClientRequestToken",
        disableRollback: "DisableRollback",
        retainExceptOnCreate: "RetainExceptOnCreate",
      },
    },
    { additionalProperties: s.json() },
  );
