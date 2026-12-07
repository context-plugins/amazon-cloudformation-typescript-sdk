import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Current status of the resource. */
export const ResourceStatusAwsCloudFormationOperationsApi = {
  CreateInProgress: "CREATE_IN_PROGRESS",
  CreateFailed: "CREATE_FAILED",
  CreateComplete: "CREATE_COMPLETE",
  DeleteInProgress: "DELETE_IN_PROGRESS",
  DeleteFailed: "DELETE_FAILED",
  DeleteComplete: "DELETE_COMPLETE",
  DeleteSkipped: "DELETE_SKIPPED",
  UpdateInProgress: "UPDATE_IN_PROGRESS",
  UpdateFailed: "UPDATE_FAILED",
  UpdateComplete: "UPDATE_COMPLETE",
  ImportFailed: "IMPORT_FAILED",
  ImportComplete: "IMPORT_COMPLETE",
  ImportInProgress: "IMPORT_IN_PROGRESS",
  ImportRollbackInProgress: "IMPORT_ROLLBACK_IN_PROGRESS",
  ImportRollbackFailed: "IMPORT_ROLLBACK_FAILED",
  ImportRollbackComplete: "IMPORT_ROLLBACK_COMPLETE",
  ExportFailed: "EXPORT_FAILED",
  ExportComplete: "EXPORT_COMPLETE",
  ExportInProgress: "EXPORT_IN_PROGRESS",
  ExportRollbackInProgress: "EXPORT_ROLLBACK_IN_PROGRESS",
  ExportRollbackFailed: "EXPORT_ROLLBACK_FAILED",
  ExportRollbackComplete: "EXPORT_ROLLBACK_COMPLETE",
  UpdateRollbackInProgress: "UPDATE_ROLLBACK_IN_PROGRESS",
  UpdateRollbackComplete: "UPDATE_ROLLBACK_COMPLETE",
  UpdateRollbackFailed: "UPDATE_ROLLBACK_FAILED",
  RollbackInProgress: "ROLLBACK_IN_PROGRESS",
  RollbackComplete: "ROLLBACK_COMPLETE",
  RollbackFailed: "ROLLBACK_FAILED",
} as const;
export type ResourceStatusAwsCloudFormationOperationsApi =
  | (typeof ResourceStatusAwsCloudFormationOperationsApi)[keyof typeof ResourceStatusAwsCloudFormationOperationsApi]
  | (string & {});

export const resourceStatusAwsCloudFormationOperationsApiSchema: EnumSchema<ResourceStatusAwsCloudFormationOperationsApi> =
  s.enumOf<ResourceStatusAwsCloudFormationOperationsApi>(ResourceStatusAwsCloudFormationOperationsApi);
