import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterTypeOutput = {
  /**
   * The identifier for this registration request. Use this registration token when calling
   * DescribeTypeRegistration, which returns information about the status and IDs of the extension
   * registration.
   */
  registrationToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerTypeOutputSchema: Schema<RegisterTypeOutput> = s.object<RegisterTypeOutput>(
  {
    registrationToken: s.optional(s.string()),
    _keysMap: {
      registrationToken: "RegistrationToken",
    },
  },
  { additionalProperties: s.json() },
);
