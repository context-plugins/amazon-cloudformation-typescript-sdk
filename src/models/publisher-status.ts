import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether the publisher is verified. Currently, all registered publishers are verified. */
export const PublisherStatus = {
  Verified: "VERIFIED",
  Unverified: "UNVERIFIED",
} as const;
export type PublisherStatus = (typeof PublisherStatus)[keyof typeof PublisherStatus] | (string & {});

export const publisherStatusSchema: EnumSchema<PublisherStatus> = s.enumOf<PublisherStatus>(PublisherStatus);
