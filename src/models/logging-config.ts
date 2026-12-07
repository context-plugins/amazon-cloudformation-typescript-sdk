import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LoggingConfig = {
  /**
   * The Amazon Resource Name (ARN) of the role that CloudFormation should assume when sending log
   * entries to CloudWatch Logs.
   */
  logRoleArn: string;
  /**
   * The Amazon CloudWatch Logs group to which CloudFormation sends error logging information when
   * invoking the extension's handlers.
   */
  logGroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loggingConfigSchema: Schema<LoggingConfig> = s.object<LoggingConfig>(
  {
    logRoleArn: s.string(),
    logGroupName: s.string(),
    _keysMap: {
      logRoleArn: "LogRoleArn",
      logGroupName: "LogGroupName",
    },
  },
  { additionalProperties: s.json() },
);
