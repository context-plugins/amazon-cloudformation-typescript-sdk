import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { changeSetHookSchema, type ChangeSetHook } from "./change-set-hook.js";
import {
  statusDescribeChangeSetHooksOutputSchema,
  type StatusDescribeChangeSetHooksOutput,
} from "./status-describe-change-set-hooks-output.js";

export type DescribeChangeSetHooksOutput = {
  /** The change set identifier (stack ID). */
  changeSetId?: string;
  /** The change set name. */
  changeSetName?: string;
  /** List of Hook objects. */
  hooks?: ChangeSetHook[];
  /** Provides the status of the change set Hook. */
  status?: StatusDescribeChangeSetHooksOutput;
  /** Pagination token, null or empty if no more results. */
  nextToken?: string;
  /** The stack identifier (stack ID). */
  stackId?: string;
  /** The stack name. */
  stackName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeChangeSetHooksOutputSchema: Schema<DescribeChangeSetHooksOutput> =
  s.object<DescribeChangeSetHooksOutput>(
    {
      changeSetId: s.optional(s.string()),
      changeSetName: s.optional(s.string()),
      hooks: s.optional(s.array(s.lazy(() => changeSetHookSchema))),
      status: s.optional(s.lazy(() => statusDescribeChangeSetHooksOutputSchema)),
      nextToken: s.optional(s.string()),
      stackId: s.optional(s.string()),
      stackName: s.optional(s.string()),
      _keysMap: {
        changeSetId: "ChangeSetId",
        changeSetName: "ChangeSetName",
        hooks: "Hooks",
        status: "Status",
        nextToken: "NextToken",
        stackId: "StackId",
        stackName: "StackName",
      },
    },
    { additionalProperties: s.json() },
  );
