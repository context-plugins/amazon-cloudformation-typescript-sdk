import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTypeRegistrationsOutput = {
  /**
   * A list of extension registration tokens. Use DescribeTypeRegistration to return detailed
   * information about a type registration request.
   */
  registrationTokenList?: string[];
  /**
   * If the request doesn't return all the remaining results, NextToken is set to a token. To
   * retrieve the next set of results, call this action again and assign that token to the request
   * object's NextToken parameter. If the request returns all results, NextToken is set to null.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTypeRegistrationsOutputSchema: Schema<ListTypeRegistrationsOutput> =
  s.object<ListTypeRegistrationsOutput>(
    {
      registrationTokenList: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      _keysMap: {
        registrationTokenList: "RegistrationTokenList",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
