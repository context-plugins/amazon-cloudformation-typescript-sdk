import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stackDriftStatusAwsCloudFormationStacksApiSchema,
  type StackDriftStatusAwsCloudFormationStacksApi,
} from "./stack-drift-status-aws-cloud-formation-stacks-api.js";

export type StackDriftInformationSummary = {
  /**
   * Status of the stack's actual configuration compared to its expected template configuration.
   * DRIFTED: The stack differs from its expected template configuration. A stack is considered to
   * have drifted if one or more of its resources have drifted. NOT_CHECKED: CloudFormation hasn't
   * checked if the stack differs from its expected template configuration. IN_SYNC: The stack's
   * actual configuration matches its expected template configuration. UNKNOWN: CloudFormation could
   * not run drift detection for a resource in the stack.
   */
  stackDriftStatus: StackDriftStatusAwsCloudFormationStacksApi;
  /**
   * Most recent time when a drift detection operation was initiated on the stack, or any of its
   * individual resources that support drift detection.
   */
  lastCheckTimestamp?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stackDriftInformationSummarySchema: Schema<StackDriftInformationSummary> =
  s.object<StackDriftInformationSummary>(
    {
      stackDriftStatus: stackDriftStatusAwsCloudFormationStacksApiSchema,
      lastCheckTimestamp: s.optional(s.dateTime()),
      _keysMap: {
        stackDriftStatus: "StackDriftStatus",
        lastCheckTimestamp: "LastCheckTimestamp",
      },
    },
    { additionalProperties: s.json() },
  );
