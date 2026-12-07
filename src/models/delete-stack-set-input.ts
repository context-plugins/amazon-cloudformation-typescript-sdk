import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { callAsVariantLzhhnhSchema, type CallAsVariantLzhhnh } from "./call-as-variant-lzhhnh.js";

export type DeleteStackSetInput = {
  /**
   * The name or unique ID of the StackSet that you're deleting. You can obtain this value by
   * running ListStackSets.
   */
  stackSetName: string;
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

export const deleteStackSetInputSchema: Schema<DeleteStackSetInput> = s.object<DeleteStackSetInput>(
  {
    stackSetName: s.string(),
    callAs: s.optional(s.lazy(() => callAsVariantLzhhnhSchema)),
    _keysMap: {
      stackSetName: "StackSetName",
      callAs: "CallAs",
    },
  },
  { additionalProperties: s.json() },
);
