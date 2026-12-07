import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  stackInstanceResourceDriftsSummarySchema,
  type StackInstanceResourceDriftsSummary,
} from "./stack-instance-resource-drifts-summary.js";

export type ListStackInstanceResourceDriftsOutput = {
  /**
   * A list of StackInstanceResourceDriftsSummary structures that contain information about the
   * specified stack instances.
   */
  summaries?: StackInstanceResourceDriftsSummary[];
  /**
   * If the previous paginated request didn't return all of the remaining results, the response
   * object's NextToken parameter value is set to a token. To retrieve the next set of results, call
   * this action again and assign that token to the request object's NextToken parameter. If there
   * are no remaining results, the previous response object's NextToken parameter is set to null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listStackInstanceResourceDriftsOutputSchema: Schema<ListStackInstanceResourceDriftsOutput> =
  s.object<ListStackInstanceResourceDriftsOutput>(
    {
      summaries: s.optional(s.array(s.lazy(() => stackInstanceResourceDriftsSummarySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        summaries: "Summaries",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
