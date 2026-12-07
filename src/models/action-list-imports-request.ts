import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionListImportsRequest = {
  /** @default "ListImports" */
  action?: "ListImports";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The name of the exported output value. CloudFormation returns the stack names that are
   * importing this value.
   */
  exportName: string;
  /**
   * The token for the next set of items to return. (You received this token from a previous call.)
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionListImportsRequestSchema: Schema<ActionListImportsRequest> =
  s.object<ActionListImportsRequest>(
    {
      action: s.defaulted(s.literal("ListImports"), "ListImports"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      exportName: s.string(),
      nextToken: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        exportName: "ExportName",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
