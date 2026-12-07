import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceActionSchema, type ResourceAction } from "./resource-action.js";

export type ChangeSetHookResourceTargetDetails = {
  /** The resource's logical ID, which is defined in the stack's template. */
  logicalResourceId?: string;
  /** The type of CloudFormation resource, such as AWS::S3::Bucket. */
  resourceType?: string;
  /** Specifies the action of the resource. */
  resourceAction?: ResourceAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const changeSetHookResourceTargetDetailsSchema: Schema<ChangeSetHookResourceTargetDetails> =
  s.object<ChangeSetHookResourceTargetDetails>(
    {
      logicalResourceId: s.optional(s.string()),
      resourceType: s.optional(s.string()),
      resourceAction: s.optional(s.lazy(() => resourceActionSchema)),
      _keysMap: {
        logicalResourceId: "LogicalResourceId",
        resourceType: "ResourceType",
        resourceAction: "ResourceAction",
      },
    },
    { additionalProperties: s.json() },
  );
