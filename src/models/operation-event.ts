import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { detailedStatusSchema, type DetailedStatus } from "./detailed-status.js";
import { eventTypeSchema, type EventType } from "./event-type.js";
import { hookFailureModeSchema, type HookFailureMode } from "./hook-failure-mode.js";
import { hookInvocationPointSchema, type HookInvocationPoint } from "./hook-invocation-point.js";
import { hookStatusSchema, type HookStatus } from "./hook-status.js";
import { operationStatusSchema, type OperationStatus } from "./operation-status.js";
import { operationTypeSchema, type OperationType } from "./operation-type.js";
import {
  resourceStatusAwsCloudFormationOperationsApiSchema,
  type ResourceStatusAwsCloudFormationOperationsApi,
} from "./resource-status-aws-cloud-formation-operations-api.js";
import { validationFailureModeSchema, type ValidationFailureMode } from "./validation-failure-mode.js";
import { validationStatusSchema, type ValidationStatus } from "./validation-status.js";

export type OperationEvent = {
  /** A unique identifier for this event. */
  eventId?: string;
  /** The unique ID name of the instance of the stack. */
  stackId?: string;
  /** The unique identifier of the operation this event belongs to. */
  operationId?: string;
  /** The type of operation. */
  operationType?: OperationType;
  /** The current status of the operation. */
  operationStatus?: OperationStatus;
  /** The type of event. */
  eventType?: EventType;
  /** The logical name of the resource as specified in the template. */
  logicalResourceId?: string;
  /** The name or unique identifier that corresponds to a physical instance ID of a resource. */
  physicalResourceId?: string;
  /** Type of resource. */
  resourceType?: string;
  /** Time the status was updated. */
  timestamp?: Date;
  /** The time when the event started. */
  startTime?: Date;
  /** The time when the event ended. */
  endTime?: Date;
  /** Current status of the resource. */
  resourceStatus?: ResourceStatusAwsCloudFormationOperationsApi;
  /** Success or failure message associated with the resource. */
  resourceStatusReason?: string;
  /** The properties used to create the resource. */
  resourceProperties?: string;
  /** A unique identifier for the request that initiated this operation. */
  clientRequestToken?: string;
  /** The type name of the Hook that was invoked. */
  hookType?: string;
  /** The status of the Hook invocation. */
  hookStatus?: HookStatus;
  /** Additional information about the Hook status. */
  hookStatusReason?: string;
  /** The point in the operation lifecycle when the Hook was invoked. */
  hookInvocationPoint?: HookInvocationPoint;
  /** Specifies how Hook failures are handled. */
  hookFailureMode?: HookFailureMode;
  /** Additional status information about the operation. */
  detailedStatus?: DetailedStatus;
  /** Specifies how validation failures are handled. */
  validationFailureMode?: ValidationFailureMode;
  /** The name of the validation that was performed. */
  validationName?: string;
  /** The status of the validation. */
  validationStatus?: ValidationStatus;
  /** Additional information about the validation status. */
  validationStatusReason?: string;
  /** The path within the resource where the validation was applied. */
  validationPath?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const operationEventSchema: Schema<OperationEvent> = s.object<OperationEvent>(
  {
    eventId: s.optional(s.string()),
    stackId: s.optional(s.string()),
    operationId: s.optional(s.string()),
    operationType: s.optional(s.lazy(() => operationTypeSchema)),
    operationStatus: s.optional(s.lazy(() => operationStatusSchema)),
    eventType: s.optional(s.lazy(() => eventTypeSchema)),
    logicalResourceId: s.optional(s.string()),
    physicalResourceId: s.optional(s.string()),
    resourceType: s.optional(s.string()),
    timestamp: s.optional(s.dateTime()),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    resourceStatus: s.optional(s.lazy(() => resourceStatusAwsCloudFormationOperationsApiSchema)),
    resourceStatusReason: s.optional(s.string()),
    resourceProperties: s.optional(s.string()),
    clientRequestToken: s.optional(s.string()),
    hookType: s.optional(s.string()),
    hookStatus: s.optional(s.lazy(() => hookStatusSchema)),
    hookStatusReason: s.optional(s.string()),
    hookInvocationPoint: s.optional(s.lazy(() => hookInvocationPointSchema)),
    hookFailureMode: s.optional(s.lazy(() => hookFailureModeSchema)),
    detailedStatus: s.optional(s.lazy(() => detailedStatusSchema)),
    validationFailureMode: s.optional(s.lazy(() => validationFailureModeSchema)),
    validationName: s.optional(s.string()),
    validationStatus: s.optional(s.lazy(() => validationStatusSchema)),
    validationStatusReason: s.optional(s.string()),
    validationPath: s.optional(s.string()),
    _keysMap: {
      eventId: "EventId",
      stackId: "StackId",
      operationId: "OperationId",
      operationType: "OperationType",
      operationStatus: "OperationStatus",
      eventType: "EventType",
      logicalResourceId: "LogicalResourceId",
      physicalResourceId: "PhysicalResourceId",
      resourceType: "ResourceType",
      timestamp: "Timestamp",
      startTime: "StartTime",
      endTime: "EndTime",
      resourceStatus: "ResourceStatus",
      resourceStatusReason: "ResourceStatusReason",
      resourceProperties: "ResourceProperties",
      clientRequestToken: "ClientRequestToken",
      hookType: "HookType",
      hookStatus: "HookStatus",
      hookStatusReason: "HookStatusReason",
      hookInvocationPoint: "HookInvocationPoint",
      hookFailureMode: "HookFailureMode",
      detailedStatus: "DetailedStatus",
      validationFailureMode: "ValidationFailureMode",
      validationName: "ValidationName",
      validationStatus: "ValidationStatus",
      validationStatusReason: "ValidationStatusReason",
      validationPath: "ValidationPath",
    },
  },
  { additionalProperties: s.json() },
);
