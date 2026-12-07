import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stackResourceDriftStatusStackResourceDriftInformationSummarySchema,
  type StackResourceDriftStatusStackResourceDriftInformationSummary,
} from "./stack-resource-drift-status-stack-resource-drift-information-summary.js";

export type StackResourceDriftInformationSummary = {
  /**
   * Status of the resource's actual configuration compared to its expected configuration. DELETED:
   * The resource differs from its expected configuration in that it has been deleted. MODIFIED: The
   * resource differs from its expected configuration. NOT_CHECKED: CloudFormation hasn't checked if
   * the resource differs from its expected configuration. Any resources that don't currently
   * support drift detection have a status of NOT_CHECKED. For more information, see Resource type
   * support for imports and drift detection. If you performed a ContinueUpdateRollback operation on
   * a stack, resources skipped using R
   */
  stackResourceDriftStatus: StackResourceDriftStatusStackResourceDriftInformationSummary;
  /**
   * When CloudFormation last checked if the resource had drifted from its expected configuration.
   */
  lastCheckTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stackResourceDriftInformationSummarySchema: Schema<StackResourceDriftInformationSummary> =
  s.object<StackResourceDriftInformationSummary>(
    {
      stackResourceDriftStatus: stackResourceDriftStatusStackResourceDriftInformationSummarySchema,
      lastCheckTimestamp: s.optional(s.dateTime()),
      _keysMap: {
        stackResourceDriftStatus: "StackResourceDriftStatus",
        lastCheckTimestamp: "LastCheckTimestamp",
      },
    },
    { additionalProperties: s.json() },
  );
