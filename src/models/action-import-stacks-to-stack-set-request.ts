import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  callAsAwsCloudFormationStacksApiSchema,
  type CallAsAwsCloudFormationStacksApi,
} from "./call-as-aws-cloud-formation-stacks-api.js";
import {
  stackSetOperationPreferencesSchema,
  type StackSetOperationPreferences,
} from "./stack-set-operation-preferences.js";

export type ActionImportStacksToStackSetRequest = {
  /** @default "ImportStacksToStackSet" */
  action?: "ImportStacksToStackSet";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The name of the StackSet. The name must be unique in the Region where you create your StackSet.
   */
  stackSetName: string;
  /**
   * The IDs of the stacks you are importing into a StackSet. You import up to 10 stacks per
   * StackSet at a time. Specify either StackIds or StackIdsUrl.
   */
  stackIds?: string[];
  /**
   * The Amazon S3 URL which contains list of stack ids to be inputted. Specify either StackIds or
   * StackIdsUrl.
   */
  stackIdsUrl?: string;
  /** The list of OU ID's to which the imported stacks must be mapped as deployment targets. */
  organizationalUnitIds?: string[];
  operationPreferences?: StackSetOperationPreferences;
  /** A unique, user defined, identifier for the StackSet operation. */
  operationId?: string;
  /**
   * By default, SELF is specified. Use SELF for StackSets with self-managed permissions. If you are
   * signed in to the management account, specify SELF. For service managed StackSets, specify
   * DELEGATED_ADMIN.
   */
  callAs?: CallAsAwsCloudFormationStacksApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionImportStacksToStackSetRequestSchema: Schema<ActionImportStacksToStackSetRequest> =
  s.object<ActionImportStacksToStackSetRequest>(
    {
      action: s.defaulted(s.literal("ImportStacksToStackSet"), "ImportStacksToStackSet"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackSetName: s.string(),
      stackIds: s.optional(s.array(s.string())),
      stackIdsUrl: s.optional(s.string()),
      organizationalUnitIds: s.optional(s.array(s.string())),
      operationPreferences: s.optional(s.lazy(() => stackSetOperationPreferencesSchema)),
      operationId: s.optional(s.string()),
      callAs: s.optional(s.lazy(() => callAsAwsCloudFormationStacksApiSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackSetName: "StackSetName",
        stackIds: "StackIds",
        stackIdsUrl: "StackIdsUrl",
        organizationalUnitIds: "OrganizationalUnitIds",
        operationPreferences: "OperationPreferences",
        operationId: "OperationId",
        callAs: "CallAs",
      },
    },
    { additionalProperties: s.json() },
  );
