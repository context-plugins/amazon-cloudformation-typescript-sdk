import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { progressStatusSchema, type ProgressStatus } from "./progress-status.js";

export type DescribeTypeRegistrationOutput = {
  /** The current status of the extension registration request. */
  progressStatus?: ProgressStatus;
  /** The description of the extension registration request. */
  description?: string;
  /**
   * The Amazon Resource Name (ARN) of the extension being registered. For registration requests
   * with a ProgressStatus of other than COMPLETE, this will be null.
   */
  typeArn?: string;
  /**
   * The Amazon Resource Name (ARN) of this specific version of the extension being registered. For
   * registration requests with a ProgressStatus of other than COMPLETE, this will be null.
   */
  typeVersionArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTypeRegistrationOutputSchema: Schema<DescribeTypeRegistrationOutput> =
  s.object<DescribeTypeRegistrationOutput>(
    {
      progressStatus: s.optional(s.lazy(() => progressStatusSchema)),
      description: s.optional(s.string()),
      typeArn: s.optional(s.string()),
      typeVersionArn: s.optional(s.string()),
      _keysMap: {
        progressStatus: "ProgressStatus",
        description: "Description",
        typeArn: "TypeArn",
        typeVersionArn: "TypeVersionArn",
      },
    },
    { additionalProperties: s.json() },
  );
