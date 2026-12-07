import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterPublisherInput = {
  /**
   * Whether you accept the Terms and Conditions for publishing extensions in the CloudFormation
   * registry. You must accept the terms and conditions in order to register to publish public
   * extensions to the CloudFormation registry. The default is false.
   */
  acceptTermsAndConditions?: boolean;
  /**
   * If you are using a Bitbucket or GitHub account for identity verification, the Amazon Resource
   * Name (ARN) for your connection to that account. For more information, see Prerequisite:
   * Registering your account to publish CloudFormation extensions in the CloudFormation Command
   * Line Interface (CLI) User Guide.
   */
  connectionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerPublisherInputSchema: Schema<RegisterPublisherInput> = s.object<RegisterPublisherInput>(
  {
    acceptTermsAndConditions: s.optional(s.boolean()),
    connectionArn: s.optional(s.string()),
    _keysMap: {
      acceptTermsAndConditions: "AcceptTermsAndConditions",
      connectionArn: "ConnectionArn",
    },
  },
  { additionalProperties: s.json() },
);
