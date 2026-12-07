import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateStackRefactorOutput = {
  /** The ID associated with the stack refactor created from the CreateStackRefactor action. */
  stackRefactorId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createStackRefactorOutputSchema: Schema<CreateStackRefactorOutput> =
  s.object<CreateStackRefactorOutput>(
    {
      stackRefactorId: s.string(),
      _keysMap: {
        stackRefactorId: "StackRefactorId",
      },
    },
    { additionalProperties: s.json() },
  );
