import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeStackRefactorInput = {
  /** The ID associated with the stack refactor created from the CreateStackRefactor action. */
  stackRefactorId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeStackRefactorInputSchema: Schema<DescribeStackRefactorInput> =
  s.object<DescribeStackRefactorInput>(
    {
      stackRefactorId: s.string(),
      _keysMap: {
        stackRefactorId: "StackRefactorId",
      },
    },
    { additionalProperties: s.json() },
  );
