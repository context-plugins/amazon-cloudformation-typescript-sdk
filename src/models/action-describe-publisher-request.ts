import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ActionDescribePublisherRequest = {
  /** @default "DescribePublisher" */
  action?: "DescribePublisher";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The ID of the extension publisher. If you don't supply a PublisherId, and you have registered
   * as an extension publisher, DescribePublisher returns information about your own publisher
   * account.
   */
  publisherId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionDescribePublisherRequestSchema: Schema<ActionDescribePublisherRequest> =
  s.object<ActionDescribePublisherRequest>(
    {
      action: s.defaulted(s.literal("DescribePublisher"), "DescribePublisher"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      publisherId: s.optional(s.string()),
      _keysMap: {
        action: "Action",
        version: "Version",
        publisherId: "PublisherId",
      },
    },
    { additionalProperties: s.json() },
  );
