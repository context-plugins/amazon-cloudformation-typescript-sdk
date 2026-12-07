import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Reserved for use by the CloudFormation CLI. */
export const ErrorCode = {
  NotUpdatable: "NotUpdatable",
  InvalidRequest: "InvalidRequest",
  AccessDenied: "AccessDenied",
  InvalidCredentials: "InvalidCredentials",
  AlreadyExists: "AlreadyExists",
  NotFound: "NotFound",
  ResourceConflict: "ResourceConflict",
  Throttling: "Throttling",
  ServiceLimitExceeded: "ServiceLimitExceeded",
  NotStabilized: "NotStabilized",
  GeneralServiceException: "GeneralServiceException",
  ServiceInternalError: "ServiceInternalError",
  NetworkFailure: "NetworkFailure",
  InternalFailure: "InternalFailure",
  InvalidTypeConfiguration: "InvalidTypeConfiguration",
  HandlerInternalFailure: "HandlerInternalFailure",
  NonCompliant: "NonCompliant",
  Unknown: "Unknown",
  UnsupportedTarget: "UnsupportedTarget",
} as const;
export type ErrorCode = (typeof ErrorCode)[keyof typeof ErrorCode] | (string & {});

export const errorCodeSchema: EnumSchema<ErrorCode> = s.enumOf<ErrorCode>(ErrorCode);
