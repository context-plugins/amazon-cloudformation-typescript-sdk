import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { executionStatusSchema, type ExecutionStatus } from "./execution-status.js";
import { statusSchema, type Status } from "./status.js";

export type ChangeSetSummary = {
  /** The ID of the stack with which the change set is associated. */
  stackId?: string;
  /** The name of the stack with which the change set is associated. */
  stackName?: string;
  /** The ID of the change set. */
  changeSetId?: string;
  /** The name of the change set. */
  changeSetName?: string;
  /**
   * If the change set execution status is AVAILABLE, you can execute the change set. If you can't
   * execute the change set, the status indicates why. For example, a change set might be in an
   * UNAVAILABLE state because CloudFormation is still creating it or in an OBSOLETE state because
   * the stack was already updated.
   */
  executionStatus?: ExecutionStatus;
  /** The state of the change set, such as CREATE_PENDING, CREATE_COMPLETE, or FAILED. */
  status?: Status;
  /**
   * A description of the change set's status. For example, if your change set is in the FAILED
   * state, CloudFormation shows the error message.
   */
  statusReason?: string;
  /** The start time when the change set was created, in UTC. */
  creationTime?: Date;
  /** Descriptive information about the change set. */
  description?: string;
  /** Specifies the current setting of IncludeNestedStacks for the change set. */
  includeNestedStacks?: boolean;
  /** The parent change set ID. */
  parentChangeSetId?: string;
  /** The root change set ID. */
  rootChangeSetId?: string;
  /** Indicates if the change set imports resources that already exist. */
  importExistingResources?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const changeSetSummarySchema: Schema<ChangeSetSummary> = s.object<ChangeSetSummary>(
  {
    stackId: s.optional(s.string()),
    stackName: s.optional(s.string()),
    changeSetId: s.optional(s.string()),
    changeSetName: s.optional(s.string()),
    executionStatus: s.optional(s.lazy(() => executionStatusSchema)),
    status: s.optional(s.lazy(() => statusSchema)),
    statusReason: s.optional(s.string()),
    creationTime: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    includeNestedStacks: s.optional(s.boolean()),
    parentChangeSetId: s.optional(s.string()),
    rootChangeSetId: s.optional(s.string()),
    importExistingResources: s.optional(s.boolean()),
    _keysMap: {
      stackId: "StackId",
      stackName: "StackName",
      changeSetId: "ChangeSetId",
      changeSetName: "ChangeSetName",
      executionStatus: "ExecutionStatus",
      status: "Status",
      statusReason: "StatusReason",
      creationTime: "CreationTime",
      description: "Description",
      includeNestedStacks: "IncludeNestedStacks",
      parentChangeSetId: "ParentChangeSetId",
      rootChangeSetId: "RootChangeSetId",
      importExistingResources: "ImportExistingResources",
    },
  },
  { additionalProperties: s.json() },
);
