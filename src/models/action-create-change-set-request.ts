import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capabilitySchema, type Capability } from "./capability.js";
import { changeSetTypeSchema, type ChangeSetType } from "./change-set-type.js";
import { deploymentConfigSchema, type DeploymentConfig } from "./deployment-config.js";
import { deploymentModeSchema, type DeploymentMode } from "./deployment-mode.js";
import { onStackFailureSchema, type OnStackFailure } from "./on-stack-failure.js";
import { parameterSchema, type Parameter } from "./parameter.js";
import { resourceToImportSchema, type ResourceToImport } from "./resource-to-import.js";
import { rollbackConfigurationSchema, type RollbackConfiguration } from "./rollback-configuration.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionCreateChangeSetRequest = {
  /** @default "CreateChangeSet" */
  action?: "CreateChangeSet";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The name or the unique ID of the stack for which you are creating a change set. CloudFormation
   * generates the change set by comparing this stack's information with the information that you
   * submit, such as a modified template or different parameter input values.
   */
  stackName: string;
  /**
   * A structure that contains the body of the revised template, with a minimum length of 1 byte and
   * a maximum length of 51,200 bytes. CloudFormation generates the change set by comparing this
   * template with the template of the stack that you specified. Conditional: You must specify only
   * one of the following parameters: TemplateBody, TemplateURL, or set the UsePreviousTemplate to
   * true.
   */
  templateBody?: string;
  /**
   * The URL of the file that contains the revised template. The URL must point to a template (max
   * size: 1 MB) that's located in an Amazon S3 bucket or a Systems Manager document. CloudFormation
   * generates the change set by comparing this template with the stack that you specified. The
   * location for an Amazon S3 bucket must start with https://. URLs from S3 static websites are not
   * supported. Conditional: You must specify only one of the following parameters: TemplateBody,
   * TemplateURL, or set the UsePreviousTemplate to true.
   */
  templateUrl?: string;
  /**
   * Whether to reuse the template that's associated with the stack to create the change set. When
   * using templates with the AWS::LanguageExtensions transform, provide the template instead of
   * using UsePreviousTemplate to ensure new parameter values and Systems Manager parameter updates
   * are applied correctly. For more information, see AWS::LanguageExtensions transform.
   * Conditional: You must specify only one of the following parameters: TemplateBody, TemplateURL,
   * or set the UsePreviousTemplate to true.
   */
  usePreviousTemplate?: boolean;
  /**
   * A list of Parameter structures that specify input parameters for the change set. For more
   * information, see the Parameter data type.
   */
  parameters?: Parameter[];
  /**
   * In some cases, you must explicitly acknowledge that your stack template contains certain
   * capabilities in order for CloudFormation to create the stack. CAPABILITY_IAM and
   * CAPABILITY_NAMED_IAM Some stack templates might include resources that can affect permissions
   * in your Amazon Web Services account, for example, by creating new IAM users. For those stacks,
   * you must explicitly acknowledge this by specifying one of these capabilities. The following IAM
   * resources require you to specify either the CAPABILITY_IAM or CAPABILITY_NAMED_IAM capability.
   * If you have IAM resources, you can specify either
   */
  capabilities?: Capability[];
  /**
   * Specifies which resource types you can work with, such as AWS::EC2::Instance or
   * Custom::MyCustomInstance. If the list of resource types doesn't include a resource type that
   * you're updating, the stack update fails. By default, CloudFormation grants permissions to all
   * resource types. IAM uses this parameter for condition keys in IAM policies for CloudFormation.
   * For more information, see Control CloudFormation access with Identity and Access Management in
   * the CloudFormation User Guide. Only one of the Capabilities and ResourceType parameters can be
   * specified.
   */
  resourceTypes?: string[];
  /**
   * The Amazon Resource Name (ARN) of an IAM role that CloudFormation assumes when executing the
   * change set. CloudFormation uses the role's credentials to make calls on your behalf.
   * CloudFormation uses this role for all future operations on the stack. Provided that users have
   * permission to operate on the stack, CloudFormation uses this role even if the users don't have
   * permission to pass it. Ensure that the role grants least permission. If you don't specify a
   * value, CloudFormation uses the role that was previously associated with the stack. If no role
   * is available, CloudFormation uses a temporary
   */
  roleArn?: string;
  rollbackConfiguration?: RollbackConfiguration;
  /**
   * The Amazon Resource Names (ARNs) of Amazon SNS topics that CloudFormation associates with the
   * stack. To remove all associated notification topics, specify an empty list.
   */
  notificationArNs?: string[];
  /**
   * Key-value pairs to associate with this stack. CloudFormation also propagates these tags to
   * resources in the stack. You can specify a maximum of 50 tags.
   */
  tags?: Tag[];
  /**
   * The name of the change set. The name must be unique among all change sets that are associated
   * with the specified stack. A change set name can contain only alphanumeric, case sensitive
   * characters, and hyphens. It must start with an alphabetical character and can't exceed 128
   * characters.
   */
  changeSetName: string;
  /**
   * A unique identifier for this CreateChangeSet request. Specify this token if you plan to retry
   * requests so that CloudFormation knows that you're not attempting to create another change set
   * with the same name. You might retry CreateChangeSet requests to ensure that CloudFormation
   * successfully received them.
   */
  clientToken?: string;
  /** A description to help you identify this change set. */
  description?: string;
  /**
   * The type of change set operation. To create a change set for a new stack, specify CREATE. To
   * create a change set for an existing stack, specify UPDATE. To create a change set for an import
   * operation, specify IMPORT. If you create a change set for a new stack, CloudFormation creates a
   * stack with a unique stack ID, but no template or resources. The stack will be in the
   * REVIEW_IN_PROGRESS state until you execute the change set. By default, CloudFormation specifies
   * UPDATE. You can't use the UPDATE type to create a change set for a new stack or the CREATE type
   * to create a change set for an existing
   */
  changeSetType?: ChangeSetType;
  /** The resources to import into your stack. */
  resourcesToImport?: ResourceToImport[];
  /**
   * Creates a change set for the all nested stacks specified in the template. The default behavior
   * of this action is set to False. To include nested sets in a change set, specify True.
   */
  includeNestedStacks?: boolean;
  /**
   * Determines what action will be taken if stack creation fails. If this parameter is specified,
   * the DisableRollback parameter to the ExecuteChangeSet API operation must not be specified. This
   * must be one of these values: DELETE - Deletes the change set if the stack creation fails. This
   * is only valid when the ChangeSetType parameter is set to CREATE. If the deletion of the stack
   * fails, the status of the stack is DELETE_FAILED. DO_NOTHING - if the stack creation fails, do
   * nothing. This is equivalent to specifying true for the DisableRollback parameter to the
   * ExecuteChangeSet API operation. ROLLBAC
   */
  onStackFailure?: OnStackFailure;
  /**
   * Indicates if the change set auto-imports resources that already exist. For more information,
   * see Import Amazon Web Services resources into a CloudFormation stack automatically in the
   * CloudFormation User Guide. This parameter can only import resources that have custom names in
   * templates. For more information, see name type in the CloudFormation User Guide. To import
   * resources that do not accept custom names, such as EC2 instances, use the ResourcesToImport
   * parameter instead.
   */
  importExistingResources?: boolean;
  /**
   * Determines how CloudFormation handles configuration drift during deployment. REVERT_DRIFT –
   * Creates a drift-aware change set that brings actual resource states in line with template
   * definitions. Provides a three-way comparison between actual state, previous deployment state,
   * and desired state. For more information, see Using drift-aware change sets in the
   * CloudFormation User Guide.
   */
  deploymentMode?: DeploymentMode;
  deploymentConfig?: DeploymentConfig;
  /**
   * Set to true to disable pre-deployment validations in changeset or stack operations. Default:
   * false
   */
  disableValidation?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateChangeSetRequestSchema: Schema<ActionCreateChangeSetRequest> =
  s.object<ActionCreateChangeSetRequest>(
    {
      action: s.defaulted(s.literal("CreateChangeSet"), "CreateChangeSet"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackName: s.string(),
      templateBody: s.optional(s.string()),
      templateUrl: s.optional(s.string()),
      usePreviousTemplate: s.optional(s.boolean()),
      parameters: s.optional(s.array(s.lazy(() => parameterSchema))),
      capabilities: s.optional(s.array(s.lazy(() => capabilitySchema))),
      resourceTypes: s.optional(s.array(s.string())),
      roleArn: s.optional(s.string()),
      rollbackConfiguration: s.optional(s.lazy(() => rollbackConfigurationSchema)),
      notificationArNs: s.optional(s.array(s.string())),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      changeSetName: s.string(),
      clientToken: s.optional(s.string()),
      description: s.optional(s.string()),
      changeSetType: s.optional(s.lazy(() => changeSetTypeSchema)),
      resourcesToImport: s.optional(s.array(s.lazy(() => resourceToImportSchema))),
      includeNestedStacks: s.optional(s.boolean()),
      onStackFailure: s.optional(s.lazy(() => onStackFailureSchema)),
      importExistingResources: s.optional(s.boolean()),
      deploymentMode: s.optional(s.lazy(() => deploymentModeSchema)),
      deploymentConfig: s.optional(s.lazy(() => deploymentConfigSchema)),
      disableValidation: s.optional(s.boolean()),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackName: "StackName",
        templateBody: "TemplateBody",
        templateUrl: "TemplateURL",
        usePreviousTemplate: "UsePreviousTemplate",
        parameters: "Parameters",
        capabilities: "Capabilities",
        resourceTypes: "ResourceTypes",
        roleArn: "RoleARN",
        rollbackConfiguration: "RollbackConfiguration",
        notificationArNs: "NotificationARNs",
        tags: "Tags",
        changeSetName: "ChangeSetName",
        clientToken: "ClientToken",
        description: "Description",
        changeSetType: "ChangeSetType",
        resourcesToImport: "ResourcesToImport",
        includeNestedStacks: "IncludeNestedStacks",
        onStackFailure: "OnStackFailure",
        importExistingResources: "ImportExistingResources",
        deploymentMode: "DeploymentMode",
        deploymentConfig: "DeploymentConfig",
        disableValidation: "DisableValidation",
      },
    },
    { additionalProperties: s.json() },
  );
