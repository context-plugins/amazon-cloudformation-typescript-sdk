import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operationEntrySchema, type OperationEntry } from "./operation-entry.js";
import {
  stackDriftInformationSummarySchema,
  type StackDriftInformationSummary,
} from "./stack-drift-information-summary.js";
import { stackStatusStackSummarySchema, type StackStatusStackSummary } from "./stack-status-stack-summary.js";

export type StackSummary = {
  /** Unique stack identifier. */
  stackId?: string;
  /** The name associated with the stack. */
  stackName: string;
  /** The template description of the template used to create the stack. */
  templateDescription?: string;
  /** The time the stack was created. */
  creationTime: Date;
  /**
   * The time the stack was last updated. This field will only be returned if the stack has been
   * updated at least once.
   */
  lastUpdatedTime?: Date;
  /** The time the stack was deleted. */
  deletionTime?: Date;
  /** The current status of the stack. */
  stackStatus: StackStatusStackSummary;
  /** Success/Failure message associated with the stack status. */
  stackStatusReason?: string;
  /**
   * For nested stacks, the stack ID of the direct parent of this stack. For the first level of
   * nested stacks, the root stack is also the parent stack. For more information, see Nested stacks
   * in the CloudFormation User Guide.
   */
  parentId?: string;
  /**
   * For nested stacks, the stack ID of the top-level stack to which the nested stack ultimately
   * belongs. For more information, see Nested stacks in the CloudFormation User Guide.
   */
  rootId?: string;
  driftInformation?: StackDriftInformationSummary;
  /** Information about the most recent operations performed on this stack. */
  lastOperations?: OperationEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stackSummarySchema: Schema<StackSummary> = s.object<StackSummary>(
  {
    stackId: s.optional(s.string()),
    stackName: s.string(),
    templateDescription: s.optional(s.string()),
    creationTime: s.dateTime(),
    lastUpdatedTime: s.optional(s.dateTime()),
    deletionTime: s.optional(s.dateTime()),
    stackStatus: stackStatusStackSummarySchema,
    stackStatusReason: s.optional(s.string()),
    parentId: s.optional(s.string()),
    rootId: s.optional(s.string()),
    driftInformation: s.optional(s.lazy(() => stackDriftInformationSummarySchema)),
    lastOperations: s.optional(s.array(s.lazy(() => operationEntrySchema))),
    _keysMap: {
      stackId: "StackId",
      stackName: "StackName",
      templateDescription: "TemplateDescription",
      creationTime: "CreationTime",
      lastUpdatedTime: "LastUpdatedTime",
      deletionTime: "DeletionTime",
      stackStatus: "StackStatus",
      stackStatusReason: "StackStatusReason",
      parentId: "ParentId",
      rootId: "RootId",
      driftInformation: "DriftInformation",
      lastOperations: "LastOperations",
    },
  },
  { additionalProperties: s.json() },
);
