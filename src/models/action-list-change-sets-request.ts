import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionListChangeSetsRequest = {
  /** @default "ListChangeSets" */
  action?: "ListChangeSets";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The name or the Amazon Resource Name (ARN) of the stack for which you want to list change sets.
   */
  stackName: string;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionListChangeSetsRequestSchema: Schema<ActionListChangeSetsRequest> =
  s.object<ActionListChangeSetsRequest>(
    {
      action: s.defaulted(s.literal("ListChangeSets"), "ListChangeSets"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackName: s.string(),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackName: "StackName",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
