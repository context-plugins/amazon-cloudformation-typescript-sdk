import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSuccessSchema, type StatusSuccess } from "./status-success.js";

export type ActionSignalResourceRequest = {
  /** @default "SignalResource" */
  action?: "SignalResource";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The stack name or unique stack ID that includes the resource that you want to signal. */
  stackName: string;
  /**
   * The logical ID of the resource that you want to signal. The logical ID is the name of the
   * resource that given in the template.
   */
  logicalResourceId: string;
  /**
   * A unique ID of the signal. When you signal Amazon EC2 instances or Auto Scaling groups, specify
   * the instance ID that you are signaling as the unique ID. If you send multiple signals to a
   * single resource (such as signaling a wait condition), each signal requires a different unique
   * ID.
   */
  uniqueId: string;
  /**
   * The status of the signal, which is either success or failure. A failure signal causes
   * CloudFormation to immediately fail the stack creation or update.
   */
  status: StatusSuccess;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionSignalResourceRequestSchema: Schema<ActionSignalResourceRequest> =
  s.object<ActionSignalResourceRequest>(
    {
      action: s.defaulted(s.literal("SignalResource"), "SignalResource"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackName: s.string(),
      logicalResourceId: s.string(),
      uniqueId: s.string(),
      status: statusSuccessSchema,
      _keysMap: {
        action: "Action",
        version: "Version",
        stackName: "StackName",
        logicalResourceId: "LogicalResourceId",
        uniqueId: "UniqueId",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
