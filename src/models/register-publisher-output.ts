import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterPublisherOutput = {
  /** The ID assigned this account by CloudFormation for publishing extensions. */
  publisherId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerPublisherOutputSchema: Schema<RegisterPublisherOutput> =
  s.object<RegisterPublisherOutput>(
    {
      publisherId: s.optional(s.string()),
      _keysMap: {
        publisherId: "PublisherId",
      },
    },
    { additionalProperties: s.json() },
  );
