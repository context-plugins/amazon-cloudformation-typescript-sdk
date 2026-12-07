import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { callAsVariantLzhhnhSchema, type CallAsVariantLzhhnh } from "./call-as-variant-lzhhnh.js";

export type ActionDescribeStackInstanceRequest = {
  /** @default "DescribeStackInstance" */
  action?: "DescribeStackInstance";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The name or the unique stack ID of the StackSet that you want to get stack instance information
   * for.
   */
  stackSetName: string;
  /** The ID of an Amazon Web Services account that's associated with this stack instance. */
  stackInstanceAccount: string;
  /** The name of a Region that's associated with this stack instance. */
  stackInstanceRegion: string;
  /**
   * [Service-managed permissions] Specifies whether you are acting as an account administrator in
   * the organization's management account or as a delegated administrator in a member account. By
   * default, SELF is specified. Use SELF for StackSets with self-managed permissions. If you are
   * signed in to the management account, specify SELF. If you are signed in to a delegated
   * administrator account, specify DELEGATED_ADMIN. Your Amazon Web Services account must be
   * registered as a delegated administrator in the management account. For more information, see
   * Register a delegated administrator in the CloudFor
   */
  callAs?: CallAsVariantLzhhnh;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribeStackInstanceRequestSchema: Schema<ActionDescribeStackInstanceRequest> =
  s.object<ActionDescribeStackInstanceRequest>(
    {
      action: s.defaulted(s.literal("DescribeStackInstance"), "DescribeStackInstance"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackSetName: s.string(),
      stackInstanceAccount: s.string(),
      stackInstanceRegion: s.string(),
      callAs: s.optional(s.lazy(() => callAsVariantLzhhnhSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackSetName: "StackSetName",
        stackInstanceAccount: "StackInstanceAccount",
        stackInstanceRegion: "StackInstanceRegion",
        callAs: "CallAs",
      },
    },
    { additionalProperties: s.json() },
  );
