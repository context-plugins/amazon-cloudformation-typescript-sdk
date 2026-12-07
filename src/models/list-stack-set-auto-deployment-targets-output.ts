import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stackSetAutoDeploymentTargetSummarySchema,
  type StackSetAutoDeploymentTargetSummary,
} from "./stack-set-auto-deployment-target-summary.js";

export type ListStackSetAutoDeploymentTargetsOutput = {
  /** An array of summaries of the deployment targets for the StackSet. */
  summaries?: StackSetAutoDeploymentTargetSummary[];
  /**
   * If the request doesn't return all the remaining results, NextToken is set to a token. To
   * retrieve the next set of results, call ListStackSetAutoDeploymentTargets again and use that
   * value for the NextToken parameter. If the request returns all results, NextToken is set to an
   * empty string.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStackSetAutoDeploymentTargetsOutputSchema: Schema<ListStackSetAutoDeploymentTargetsOutput> =
  s.object<ListStackSetAutoDeploymentTargetsOutput>(
    {
      summaries: s.optional(s.array(s.lazy(() => stackSetAutoDeploymentTargetSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        summaries: "Summaries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
