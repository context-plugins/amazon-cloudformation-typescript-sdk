import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoDeploymentSchema, type AutoDeployment } from "./auto-deployment.js";
import { callAsVariantLzhhnhSchema, type CallAsVariantLzhhnh } from "./call-as-variant-lzhhnh.js";
import { capabilitySchema, type Capability } from "./capability.js";
import { deploymentTargetsSchema, type DeploymentTargets } from "./deployment-targets.js";
import { managedExecutionSchema, type ManagedExecution } from "./managed-execution.js";
import { parameterSchema, type Parameter } from "./parameter.js";
import {
  permissionModelVariantTsxphvSchema,
  type PermissionModelVariantTsxphv,
} from "./permission-model-variant-tsxphv.js";
import {
  stackSetOperationPreferencesSchema,
  type StackSetOperationPreferences,
} from "./stack-set-operation-preferences.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionUpdateStackSetRequest = {
  /** @default "UpdateStackSet" */
  action?: "UpdateStackSet";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /** The name or unique ID of the StackSet that you want to update. */
  stackSetName: string;
  /** A brief description of updates that you are making. */
  description?: string;
  /**
   * The structure that contains the template body, with a minimum length of 1 byte and a maximum
   * length of 51,200 bytes. Conditional: You must specify only one of the following parameters:
   * TemplateBody or TemplateURL—or set UsePreviousTemplate to true.
   */
  templateBody?: string;
  /**
   * The URL of a file that contains the template body. The URL must point to a template (maximum
   * size: 1 MB) that is located in an Amazon S3 bucket or a Systems Manager document. The location
   * for an Amazon S3 bucket must start with https://. S3 static website URLs are not supported.
   * Conditional: You must specify only one of the following parameters: TemplateBody or
   * TemplateURL—or set UsePreviousTemplate to true.
   */
  templateUrl?: string;
  /**
   * Use the existing template that's associated with the StackSet that you're updating.
   * Conditional: You must specify only one of the following parameters: TemplateBody or
   * TemplateURL—or set UsePreviousTemplate to true.
   */
  usePreviousTemplate?: boolean;
  /** A list of input parameters for the StackSet template. */
  parameters?: Parameter[];
  /**
   * In some cases, you must explicitly acknowledge that your stack template contains certain
   * capabilities in order for CloudFormation to update the StackSet and its associated stack
   * instances. CAPABILITY_IAM and CAPABILITY_NAMED_IAM Some stack templates might include resources
   * that can affect permissions in your Amazon Web Services account, for example, by creating new
   * IAM users. For those stacks sets, you must explicitly acknowledge this by specifying one of
   * these capabilities. The following IAM resources require you to specify either the
   * CAPABILITY_IAM or CAPABILITY_NAMED_IAM capability. If you
   */
  capabilities?: Capability[];
  /**
   * The key-value pairs to associate with this StackSet and the stacks created from it.
   * CloudFormation also propagates these tags to supported resources that are created in the
   * stacks. You can specify a maximum number of 50 tags. If you specify tags for this parameter,
   * those tags replace any list of tags that are currently associated with this StackSet. This
   * means: If you don't specify this parameter, CloudFormation doesn't modify the stack's tags. If
   * you specify any tags using this parameter, you must specify all the tags that you want
   * associated with this StackSet, even tags you've specified bef
   */
  tags?: Tag[];
  operationPreferences?: StackSetOperationPreferences;
  /**
   * [Self-managed permissions] The Amazon Resource Name (ARN) of the IAM role to use to update this
   * StackSet. Specify an IAM role only if you are using customized administrator roles to control
   * which users or groups can manage specific StackSets within the same administrator account. For
   * more information, see Grant self-managed permissions in the CloudFormation User Guide. If you
   * specified a customized administrator role when you created the StackSet, you must specify a
   * customized administrator role, even if it is the same customized administrator role used with
   * this StackSet previously.
   */
  administrationRoleArn?: string;
  /**
   * [Self-managed permissions] The name of the IAM execution role to use to update the stack set.
   * If you do not specify an execution role, CloudFormation uses the
   * AWSCloudFormationStackSetExecutionRole role for the StackSet operation. Specify an IAM role
   * only if you are using customized execution roles to control which stack resources users and
   * groups can include in their StackSets. If you specify a customized execution role,
   * CloudFormation uses that role to update the stack. If you do not specify a customized execution
   * role, CloudFormation performs the update using the role previously associated
   */
  executionRoleName?: string;
  deploymentTargets?: DeploymentTargets;
  /**
   * Describes how the IAM roles required for StackSet operations are created. You cannot modify
   * PermissionModel if there are stack instances associated with your stack set. With self-managed
   * permissions, you must create the administrator and execution roles required to deploy to target
   * accounts. For more information, see Grant self-managed permissions. With service-managed
   * permissions, StackSets automatically creates the IAM roles required to deploy to accounts
   * managed by Organizations. For more information, see Activate trusted access for StackSets with
   * Organizations.
   */
  permissionModel?: PermissionModelVariantTsxphv;
  autoDeployment?: AutoDeployment;
  /**
   * The unique ID for this StackSet operation. The operation ID also functions as an idempotency
   * token, to ensure that CloudFormation performs the StackSet operation only once, even if you
   * retry the request multiple times. You might retry StackSet operation requests to ensure that
   * CloudFormation successfully received them. If you don't specify an operation ID, CloudFormation
   * generates one automatically. Repeating this StackSet operation with a new operation ID retries
   * all stack instances whose status is OUTDATED.
   */
  operationId?: string;
  /**
   * [Self-managed permissions] The accounts in which to update associated stack instances. If you
   * specify accounts, you must also specify the Amazon Web Services Regions in which to update
   * StackSet instances. To update all the stack instances associated with this StackSet, don't
   * specify the Accounts or Regions properties. If the StackSet update includes changes to the
   * template (that is, if the TemplateBody or TemplateURL properties are specified), or the
   * Parameters property, CloudFormation marks all stack instances with a status of OUTDATED prior
   * to updating the stack instances in the specified ac
   */
  accounts?: string[];
  /**
   * The Amazon Web Services Regions in which to update associated stack instances. If you specify
   * Regions, you must also specify accounts in which to update StackSet instances. To update all
   * the stack instances associated with this StackSet, do not specify the Accounts or Regions
   * properties. If the StackSet update includes changes to the template (that is, if the
   * TemplateBody or TemplateURL properties are specified), or the Parameters property,
   * CloudFormation marks all stack instances with a status of OUTDATED prior to updating the stack
   * instances in the specified accounts and Regions. If the Stac
   */
  regions?: string[];
  /**
   * [Service-managed permissions] Specifies whether you are acting as an account administrator in
   * the organization's management account or as a delegated administrator in a member account. By
   * default, SELF is specified. Use SELF for StackSets with self-managed permissions. If you are
   * signed in to the management account, specify SELF. If you are signed in to a delegated
   * administrator account, specify DELEGATED_ADMIN. Your Amazon Web Services account must be
   * registered as a delegated administrator in the management account. For more information, see
   * Register a delegated administrator in the CloudFor
   */
  callAs?: CallAsVariantLzhhnh;
  managedExecution?: ManagedExecution;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionUpdateStackSetRequestSchema: Schema<ActionUpdateStackSetRequest> =
  s.object<ActionUpdateStackSetRequest>(
    {
      action: s.defaulted(s.literal("UpdateStackSet"), "UpdateStackSet"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackSetName: s.string(),
      description: s.optional(s.string()),
      templateBody: s.optional(s.string()),
      templateUrl: s.optional(s.string()),
      usePreviousTemplate: s.optional(s.boolean()),
      parameters: s.optional(s.array(s.lazy(() => parameterSchema))),
      capabilities: s.optional(s.array(s.lazy(() => capabilitySchema))),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      operationPreferences: s.optional(s.lazy(() => stackSetOperationPreferencesSchema)),
      administrationRoleArn: s.optional(s.string()),
      executionRoleName: s.optional(s.string()),
      deploymentTargets: s.optional(s.lazy(() => deploymentTargetsSchema)),
      permissionModel: s.optional(s.lazy(() => permissionModelVariantTsxphvSchema)),
      autoDeployment: s.optional(s.lazy(() => autoDeploymentSchema)),
      operationId: s.optional(s.string()),
      accounts: s.optional(s.array(s.string())),
      regions: s.optional(s.array(s.string())),
      callAs: s.optional(s.lazy(() => callAsVariantLzhhnhSchema)),
      managedExecution: s.optional(s.lazy(() => managedExecutionSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackSetName: "StackSetName",
        description: "Description",
        templateBody: "TemplateBody",
        templateUrl: "TemplateURL",
        usePreviousTemplate: "UsePreviousTemplate",
        parameters: "Parameters",
        capabilities: "Capabilities",
        tags: "Tags",
        operationPreferences: "OperationPreferences",
        administrationRoleArn: "AdministrationRoleARN",
        executionRoleName: "ExecutionRoleName",
        deploymentTargets: "DeploymentTargets",
        permissionModel: "PermissionModel",
        autoDeployment: "AutoDeployment",
        operationId: "OperationId",
        accounts: "Accounts",
        regions: "Regions",
        callAs: "CallAs",
        managedExecution: "ManagedExecution",
      },
    },
    { additionalProperties: s.json() },
  );
