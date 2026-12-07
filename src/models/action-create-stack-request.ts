import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capabilitySchema, type Capability } from "./capability.js";
import { deploymentConfigSchema, type DeploymentConfig } from "./deployment-config.js";
import { onFailureSchema, type OnFailure } from "./on-failure.js";
import { parameterSchema, type Parameter } from "./parameter.js";
import { rollbackConfigurationSchema, type RollbackConfiguration } from "./rollback-configuration.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionCreateStackRequest = {
  /** @default "CreateStack" */
  action?: "CreateStack";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The name that's associated with the stack. The name must be unique in the Region in which you
   * are creating the stack. A stack name can contain only alphanumeric characters (case sensitive)
   * and hyphens. It must start with an alphabetical character and can't be longer than 128
   * characters.
   */
  stackName: string;
  /**
   * Structure that contains the template body with a minimum length of 1 byte and a maximum length
   * of 51,200 bytes. Conditional: You must specify either TemplateBody or TemplateURL, but not
   * both.
   */
  templateBody?: string;
  /**
   * The URL of a file that contains the template body. The URL must point to a template (max size:
   * 1 MB) that's located in an Amazon S3 bucket or a Systems Manager document. The location for an
   * Amazon S3 bucket must start with https://. URLs from S3 static websites are not supported.
   * Conditional: You must specify either the TemplateBody or the TemplateURL parameter, but not
   * both.
   */
  templateUrl?: string;
  /**
   * A list of Parameter structures that specify input parameters for the stack. For more
   * information, see the Parameter data type.
   */
  parameters?: Parameter[];
  /**
   * Set to true to disable rollback of the stack if stack creation failed. You can specify either
   * DisableRollback or OnFailure, but not both. Default: false
   */
  disableRollback?: boolean;
  rollbackConfiguration?: RollbackConfiguration;
  /**
   * The amount of time that can pass before the stack status becomes CREATE_FAILED; if
   * DisableRollback is not set or is set to false, the stack will be rolled back.
   */
  timeoutInMinutes?: number;
  /**
   * The Amazon SNS topic ARNs to publish stack related events. You can find your Amazon SNS topic
   * ARNs using the Amazon SNS console or your Command Line Interface (CLI).
   */
  notificationArNs?: string[];
  /**
   * In some cases, you must explicitly acknowledge that your stack template contains certain
   * capabilities in order for CloudFormation to create the stack. CAPABILITY_IAM and
   * CAPABILITY_NAMED_IAM Some stack templates might include resources that can affect permissions
   * in your Amazon Web Services account; for example, by creating new IAM users. For those stacks,
   * you must explicitly acknowledge this by specifying one of these capabilities. The following IAM
   * resources require you to specify either the CAPABILITY_IAM or CAPABILITY_NAMED_IAM capability.
   * If you have IAM resources, you can specify either
   */
  capabilities?: Capability[];
  /**
   * Specifies which resource types you can work with, such as AWS::EC2::Instance or
   * Custom::MyCustomInstance. If the list of resource types doesn't include a resource that you're
   * creating, the stack creation fails. By default, CloudFormation grants permissions to all
   * resource types. IAM uses this parameter for CloudFormation-specific condition keys in IAM
   * policies. For more information, see Control CloudFormation access with Identity and Access
   * Management. Only one of the Capabilities and ResourceType parameters can be specified.
   */
  resourceTypes?: string[];
  /**
   * The Amazon Resource Name (ARN) of an IAM role that CloudFormation assumes to create the stack.
   * CloudFormation uses the role's credentials to make calls on your behalf. CloudFormation always
   * uses this role for all future operations on the stack. Provided that users have permission to
   * operate on the stack, CloudFormation uses this role even if the users don't have permission to
   * pass it. Ensure that the role grants least privilege. If you don't specify a value,
   * CloudFormation uses the role that was previously associated with the stack. If no role is
   * available, CloudFormation uses a temporary sess
   */
  roleArn?: string;
  /**
   * Determines what action will be taken if stack creation fails. This must be one of: DO_NOTHING,
   * ROLLBACK, or DELETE. You can specify either OnFailure or DisableRollback, but not both.
   * Although the default setting is ROLLBACK, there is one exception. This exception occurs when a
   * StackSet attempts to deploy a stack instance and the stack instance fails to create
   * successfully. In this case, the CreateStack call overrides the default setting and sets the
   * value of OnFailure to DELETE. Default: ROLLBACK
   */
  onFailure?: OnFailure;
  /**
   * Structure that contains the stack policy body. For more information, see Prevent updates to
   * stack resources in the CloudFormation User Guide. You can specify either the StackPolicyBody or
   * the StackPolicyURL parameter, but not both.
   */
  stackPolicyBody?: string;
  /**
   * Location of a file that contains the stack policy. The URL must point to a policy (maximum
   * size: 16 KB) located in an S3 bucket in the same Region as the stack. The location for an
   * Amazon S3 bucket must start with https://. URLs from S3 static websites are not supported. You
   * can specify either the StackPolicyBody or the StackPolicyURL parameter, but not both.
   */
  stackPolicyUrl?: string;
  /**
   * Key-value pairs to associate with this stack. CloudFormation also propagates these tags to the
   * resources created in the stack. A maximum number of 50 tags can be specified.
   */
  tags?: Tag[];
  /**
   * A unique identifier for this CreateStack request. Specify this token if you plan to retry
   * requests so that CloudFormation knows that you're not attempting to create a stack with the
   * same name. You might retry CreateStack requests to ensure that CloudFormation successfully
   * received them. All events initiated by a given stack operation are assigned the same client
   * request token, which you can use to track operations. For example, if you execute a CreateStack
   * operation with the token token1, then all the StackEvents generated by that operation will have
   * ClientRequestToken set as token1. In the co
   */
  clientRequestToken?: string;
  /**
   * Whether to enable termination protection on the specified stack. If a user attempts to delete a
   * stack with termination protection enabled, the operation fails and the stack remains unchanged.
   * For more information, see Protect CloudFormation stacks from being deleted in the
   * CloudFormation User Guide. Termination protection is deactivated on stacks by default. For
   * nested stacks, termination protection is set on the root stack and can't be changed directly on
   * the nested stack.
   */
  enableTerminationProtection?: boolean;
  /**
   * When set to true, newly created resources are deleted when the operation rolls back. This
   * includes newly created resources marked with a deletion policy of Retain. Default: false
   */
  retainExceptOnCreate?: boolean;
  deploymentConfig?: DeploymentConfig;
  /**
   * Set to true to disable pre-deployment validations in changeset or stack operations. Default:
   * false
   */
  disableValidation?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateStackRequestSchema: Schema<ActionCreateStackRequest> =
  s.object<ActionCreateStackRequest>(
    {
      action: s.defaulted(s.literal("CreateStack"), "CreateStack"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackName: s.string(),
      templateBody: s.optional(s.string()),
      templateUrl: s.optional(s.string()),
      parameters: s.optional(s.array(s.lazy(() => parameterSchema))),
      disableRollback: s.optional(s.boolean()),
      rollbackConfiguration: s.optional(s.lazy(() => rollbackConfigurationSchema)),
      timeoutInMinutes: s.optional(s.int()),
      notificationArNs: s.optional(s.array(s.string())),
      capabilities: s.optional(s.array(s.lazy(() => capabilitySchema))),
      resourceTypes: s.optional(s.array(s.string())),
      roleArn: s.optional(s.string()),
      onFailure: s.optional(s.lazy(() => onFailureSchema)),
      stackPolicyBody: s.optional(s.string()),
      stackPolicyUrl: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      clientRequestToken: s.optional(s.string()),
      enableTerminationProtection: s.optional(s.boolean()),
      retainExceptOnCreate: s.optional(s.boolean()),
      deploymentConfig: s.optional(s.lazy(() => deploymentConfigSchema)),
      disableValidation: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackName: "StackName",
        templateBody: "TemplateBody",
        templateUrl: "TemplateURL",
        parameters: "Parameters",
        disableRollback: "DisableRollback",
        rollbackConfiguration: "RollbackConfiguration",
        timeoutInMinutes: "TimeoutInMinutes",
        notificationArNs: "NotificationARNs",
        capabilities: "Capabilities",
        resourceTypes: "ResourceTypes",
        roleArn: "RoleARN",
        onFailure: "OnFailure",
        stackPolicyBody: "StackPolicyBody",
        stackPolicyUrl: "StackPolicyURL",
        tags: "Tags",
        clientRequestToken: "ClientRequestToken",
        enableTerminationProtection: "EnableTerminationProtection",
        retainExceptOnCreate: "RetainExceptOnCreate",
        deploymentConfig: "DeploymentConfig",
        disableValidation: "DisableValidation",
      },
    },
    { additionalProperties: s.json() },
  );
