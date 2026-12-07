import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { currentOperationStatusSchema, type CurrentOperationStatus } from "./current-operation-status.js";
import { errorCodeSchema, type ErrorCode } from "./error-code.js";
import { operationStatusPendingSchema, type OperationStatusPending } from "./operation-status-pending.js";

export type RecordHandlerProgressInput = {
  /** Reserved for use by the CloudFormation CLI. */
  bearerToken: string;
  /** Reserved for use by the CloudFormation CLI. */
  operationStatus: OperationStatusPending;
  /** Reserved for use by the CloudFormation CLI. */
  currentOperationStatus?: CurrentOperationStatus;
  /** Reserved for use by the CloudFormation CLI. */
  statusMessage?: string;
  /** Reserved for use by the CloudFormation CLI. */
  errorCode?: ErrorCode;
  /** Reserved for use by the CloudFormation CLI. */
  resourceModel?: string;
  /** Reserved for use by the CloudFormation CLI. */
  clientRequestToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recordHandlerProgressInputSchema: Schema<RecordHandlerProgressInput> =
  s.object<RecordHandlerProgressInput>(
    {
      bearerToken: s.string(),
      operationStatus: operationStatusPendingSchema,
      currentOperationStatus: s.optional(s.lazy(() => currentOperationStatusSchema)),
      statusMessage: s.optional(s.string()),
      errorCode: s.optional(s.lazy(() => errorCodeSchema)),
      resourceModel: s.optional(s.string()),
      clientRequestToken: s.optional(s.string()),
      _keysMap: {
        bearerToken: "BearerToken",
        operationStatus: "OperationStatus",
        currentOperationStatus: "CurrentOperationStatus",
        statusMessage: "StatusMessage",
        errorCode: "ErrorCode",
        resourceModel: "ResourceModel",
        clientRequestToken: "ClientRequestToken",
      },
    },
    { additionalProperties: s.json() },
  );
