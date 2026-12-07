import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the template generation. Supported values are: CreatePending - the creation of the
 * template is pending. CreateInProgress - the creation of the template is in progress.
 * DeletePending - the deletion of the template is pending. DeleteInProgress - the deletion of the
 * template is in progress. UpdatePending - the update of the template is pending. UpdateInProgress
 * - the update of the template is in progress. Failed - the template operation failed. Complete -
 * the template operation is complete.
 */
export const StatusAwsCloudFormationGeneratedTemplateApi = {
  CreatePending: "CREATE_PENDING",
  UpdatePending: "UPDATE_PENDING",
  DeletePending: "DELETE_PENDING",
  CreateInProgress: "CREATE_IN_PROGRESS",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  DeleteInProgress: "DELETE_IN_PROGRESS",
  Failed: "FAILED",
  Complete: "COMPLETE",
} as const;
export type StatusAwsCloudFormationGeneratedTemplateApi =
  | (typeof StatusAwsCloudFormationGeneratedTemplateApi)[keyof typeof StatusAwsCloudFormationGeneratedTemplateApi]
  | (string & {});

export const statusAwsCloudFormationGeneratedTemplateApiSchema: EnumSchema<StatusAwsCloudFormationGeneratedTemplateApi> =
  s.enumOf<StatusAwsCloudFormationGeneratedTemplateApi>(StatusAwsCloudFormationGeneratedTemplateApi);
