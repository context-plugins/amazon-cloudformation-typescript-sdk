import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribePublisherInput = {
  /**
   * The ID of the extension publisher. If you don't supply a PublisherId, and you have registered
   * as an extension publisher, DescribePublisher returns information about your own publisher
   * account.
   */
  publisherId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePublisherInputSchema: Schema<DescribePublisherInput> = s.object<DescribePublisherInput>(
  {
    publisherId: s.optional(s.string()),
    _keysMap: {
      publisherId: "PublisherId",
    },
  },
  { additionalProperties: s.json() },
);
