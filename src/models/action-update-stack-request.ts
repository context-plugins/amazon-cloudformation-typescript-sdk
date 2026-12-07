import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capabilitySchema, type Capability } from "./capability.js";
import { deploymentConfigSchema, type DeploymentConfig } from "./deployment-config.js";
import { parameterSchema, type Parameter } from "./parameter.js";
import { rollbackConfigurationSchema, type RollbackConfiguration } from "./rollback-configuration.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionUpdateStackRequest = {
  /** @default "UpdateStack" */
  action?: "UpdateStack";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The name or unique stack ID of the stack to update. */
  stackName: string;
  /**
   * Structure that contains the template body with a minimum length of 1 byte and a maximum length
   * of 51,200 bytes. Conditional: You must specify only one of the following parameters:
   * TemplateBody, TemplateURL, or set the UsePreviousTemplate to true.
   */
  templateBody?: string;
  /**
   * The URL of a file that contains the template body. The URL must point to a template that's
   * located in an Amazon S3 bucket or a Systems Manager document. The location for an Amazon S3
   * bucket must start with https://. Conditional: You must specify only one of the following
   * parameters: TemplateBody, TemplateURL, or set the UsePreviousTemplate to true.
   */
  templateUrl?: string;
  /**
   * Reuse the existing template that is associated with the stack that you are updating. When using
   * templates with the AWS::LanguageExtensions transform, provide the template instead of using
   * UsePreviousTemplate to ensure new parameter values and Systems Manager parameter updates are
   * applied correctly. For more information, see AWS::LanguageExtensions transform. Conditional:
   * You must specify only one of the following parameters: TemplateBody, TemplateURL, or set the
   * UsePreviousTemplate to true.
   */
  usePreviousTemplate?: boolean;
  /**
   * Structure that contains the temporary overriding stack policy body. You can specify either the
   * StackPolicyDuringUpdateBody or the StackPolicyDuringUpdateURL parameter, but not both. If you
   * want to update protected resources, specify a temporary overriding stack policy during this
   * update. If you don't specify a stack policy, the current policy that is associated with the
   * stack will be used.
   */
  stackPolicyDuringUpdateBody?: string;
  /**
   * Location of a file that contains the temporary overriding stack policy. The URL must point to a
   * policy (max size: 16KB) located in an S3 bucket in the same Region as the stack. The location
   * for an Amazon S3 bucket must start with https://. URLs from S3 static websites are not
   * supported. You can specify either the StackPolicyDuringUpdateBody or the
   * StackPolicyDuringUpdateURL parameter, but not both. If you want to update protected resources,
   * specify a temporary overriding stack policy during this update. If you don't specify a stack
   * policy, the current policy that is associated with the stack w
   */
  stackPolicyDuringUpdateUrl?: string;
  /**
   * A list of Parameter structures that specify input parameters for the stack. For more
   * information, see the Parameter data type.
   */
  parameters?: Parameter[];
  /**
   * In some cases, you must explicitly acknowledge that your stack template contains certain
   * capabilities in order for CloudFormation to update the stack. CAPABILITY_IAM and
   * CAPABILITY_NAMED_IAM Some stack templates might include resources that can affect permissions
   * in your Amazon Web Services account, for example, by creating new IAM users. For those stacks,
   * you must explicitly acknowledge this by specifying one of these capabilities. The following IAM
   * resources require you to specify either the CAPABILITY_IAM or CAPABILITY_NAMED_IAM capability.
   * If you have IAM resources, you can specify either
   */
  capabilities?: Capability[];
  /**
   * Specifies which resource types you can work with, such as AWS::EC2::Instance or
   * Custom::MyCustomInstance. If the list of resource types doesn't include a resource that you're
   * updating, the stack update fails. By default, CloudFormation grants permissions to all resource
   * types. IAM uses this parameter for CloudFormation-specific condition keys in IAM policies. For
   * more information, see Control CloudFormation access with Identity and Access Management. Only
   * one of the Capabilities and ResourceType parameters can be specified.
   */
  resourceTypes?: string[];
  /**
   * The Amazon Resource Name (ARN) of an IAM role that CloudFormation assumes to update the stack.
   * CloudFormation uses the role's credentials to make calls on your behalf. CloudFormation always
   * uses this role for all future operations on the stack. Provided that users have permission to
   * operate on the stack, CloudFormation uses this role even if the users don't have permission to
   * pass it. Ensure that the role grants least privilege. If you don't specify a value,
   * CloudFormation uses the role that was previously associated with the stack. If no role is
   * available, CloudFormation uses a temporary sess
   */
  roleArn?: string;
  rollbackConfiguration?: RollbackConfiguration;
  /**
   * Structure that contains a new stack policy body. You can specify either the StackPolicyBody or
   * the StackPolicyURL parameter, but not both. You might update the stack policy, for example, in
   * order to protect a new resource that you created during a stack update. If you don't specify a
   * stack policy, the current policy that is associated with the stack is unchanged.
   */
  stackPolicyBody?: string;
  /**
   * Location of a file that contains the updated stack policy. The URL must point to a policy (max
   * size: 16KB) located in an S3 bucket in the same Region as the stack. The location for an Amazon
   * S3 bucket must start with https://. URLs from S3 static websites are not supported. You can
   * specify either the StackPolicyBody or the StackPolicyURL parameter, but not both. You might
   * update the stack policy, for example, in order to protect a new resource that you created
   * during a stack update. If you don't specify a stack policy, the current policy that is
   * associated with the stack is unchanged.
   */
  stackPolicyUrl?: string;
  /**
   * Amazon Simple Notification Service topic Amazon Resource Names (ARNs) that CloudFormation
   * associates with the stack. Specify an empty list to remove all notification topics.
   */
  notificationArNs?: string[];
  /**
   * Key-value pairs to associate with this stack. CloudFormation also propagates these tags to
   * supported resources in the stack. You can specify a maximum number of 50 tags. If you don't
   * specify this parameter, CloudFormation doesn't modify the stack's tags. If you specify an empty
   * value, CloudFormation removes all associated tags.
   */
  tags?: Tag[];
  /**
   * Preserve the state of previously provisioned resources when an operation fails. Default: False
   */
  disableRollback?: boolean;
  /**
   * A unique identifier for this UpdateStack request. Specify this token if you plan to retry
   * requests so that CloudFormation knows that you're not attempting to update a stack with the
   * same name. You might retry UpdateStack requests to ensure that CloudFormation successfully
   * received them. All events triggered by a given stack operation are assigned the same client
   * request token, which you can use to track operations. For example, if you execute a CreateStack
   * operation with the token token1, then all the StackEvents generated by that operation will have
   * ClientRequestToken set as token1. In the co
   */
  clientRequestToken?: string;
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

export const actionUpdateStackRequestSchema: Schema<ActionUpdateStackRequest> =
  s.object<ActionUpdateStackRequest>(
    {
      action: s.defaulted(s.literal("UpdateStack"), "UpdateStack"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackName: s.string(),
      templateBody: s.optional(s.string()),
      templateUrl: s.optional(s.string()),
      usePreviousTemplate: s.optional(s.boolean()),
      stackPolicyDuringUpdateBody: s.optional(s.string()),
      stackPolicyDuringUpdateUrl: s.optional(s.string()),
      parameters: s.optional(s.array(s.lazy(() => parameterSchema))),
      capabilities: s.optional(s.array(s.lazy(() => capabilitySchema))),
      resourceTypes: s.optional(s.array(s.string())),
      roleArn: s.optional(s.string()),
      rollbackConfiguration: s.optional(s.lazy(() => rollbackConfigurationSchema)),
      stackPolicyBody: s.optional(s.string()),
      stackPolicyUrl: s.optional(s.string()),
      notificationArNs: s.optional(s.array(s.string())),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      disableRollback: s.optional(s.boolean()),
      clientRequestToken: s.optional(s.string()),
      retainExceptOnCreate: s.optional(s.boolean()),
      deploymentConfig: s.optional(s.lazy(() => deploymentConfigSchema)),
      disableValidation: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackName: "StackName",
        templateBody: "TemplateBody",
        templateUrl: "TemplateURL",
        usePreviousTemplate: "UsePreviousTemplate",
        stackPolicyDuringUpdateBody: "StackPolicyDuringUpdateBody",
        stackPolicyDuringUpdateUrl: "StackPolicyDuringUpdateURL",
        parameters: "Parameters",
        capabilities: "Capabilities",
        resourceTypes: "ResourceTypes",
        roleArn: "RoleARN",
        rollbackConfiguration: "RollbackConfiguration",
        stackPolicyBody: "StackPolicyBody",
        stackPolicyUrl: "StackPolicyURL",
        notificationArNs: "NotificationARNs",
        tags: "Tags",
        disableRollback: "DisableRollback",
        clientRequestToken: "ClientRequestToken",
        retainExceptOnCreate: "RetainExceptOnCreate",
        deploymentConfig: "DeploymentConfig",
        disableValidation: "DisableValidation",
      },
    },
    { additionalProperties: s.json() },
  );
