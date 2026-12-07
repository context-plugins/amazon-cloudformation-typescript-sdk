import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoDeploymentSchema, type AutoDeployment } from "./auto-deployment.js";
import {
  callAsAwsCloudFormationStackSetApiSchema,
  type CallAsAwsCloudFormationStackSetApi,
} from "./call-as-aws-cloud-formation-stack-set-api.js";
import { capabilitySchema, type Capability } from "./capability.js";
import { managedExecutionSchema, type ManagedExecution } from "./managed-execution.js";
import { parameterSchema, type Parameter } from "./parameter.js";
import { permissionModelSchema, type PermissionModel } from "./permission-model.js";
import { tagSchema, type Tag } from "./tag.js";

export type ActionCreateStackSetRequest = {
  /** @default "CreateStackSet" */
  action?: "CreateStackSet";
  /** @default "2010-05-15" */
  version?: "2010-05-15";
  /**
   * The name to associate with the StackSet. The name must be unique in the Region where you create
   * your StackSet. A stack name can contain only alphanumeric characters (case-sensitive) and
   * hyphens. It must start with an alphabetic character and can't be longer than 128 characters.
   */
  stackSetName: string;
  /**
   * A description of the StackSet. You can use the description to identify the StackSet's purpose
   * or other important information.
   */
  description?: string;
  /**
   * The structure that contains the template body, with a minimum length of 1 byte and a maximum
   * length of 51,200 bytes. Conditional: You must specify either the TemplateBody or the
   * TemplateURL parameter, but not both.
   */
  templateBody?: string;
  /**
   * The URL of a file that contains the template body. The URL must point to a template (maximum
   * size: 1 MB) that's located in an Amazon S3 bucket or a Systems Manager document. The location
   * for an Amazon S3 bucket must start with https://. S3 static website URLs are not supported.
   * Conditional: You must specify either the TemplateBody or the TemplateURL parameter, but not
   * both.
   */
  templateUrl?: string;
  /**
   * The stack ID you are importing into a new StackSet. Specify the Amazon Resource Name (ARN) of
   * the stack.
   */
  stackId?: string;
  /** The input parameters for the StackSet template. */
  parameters?: Parameter[];
  /**
   * In some cases, you must explicitly acknowledge that your StackSet template contains certain
   * capabilities in order for CloudFormation to create the StackSet and related stack instances.
   * CAPABILITY_IAM and CAPABILITY_NAMED_IAM Some stack templates might include resources that can
   * affect permissions in your Amazon Web Services account; for example, by creating new IAM users.
   * For those StackSets, you must explicitly acknowledge this by specifying one of these
   * capabilities. The following IAM resources require you to specify either the CAPABILITY_IAM or
   * CAPABILITY_NAMED_IAM capability. If you have I
   */
  capabilities?: Capability[];
  /**
   * The key-value pairs to associate with this StackSet and the stacks created from it.
   * CloudFormation also propagates these tags to supported resources that are created in the
   * stacks. A maximum number of 50 tags can be specified. If you specify tags as part of a
   * CreateStackSet action, CloudFormation checks to see if you have the required IAM permission to
   * tag resources. If you don't, the entire CreateStackSet action fails with an access denied
   * error, and the StackSet is not created.
   */
  tags?: Tag[];
  /**
   * The Amazon Resource Name (ARN) of the IAM role to use to create this StackSet. Specify an IAM
   * role only if you are using customized administrator roles to control which users or groups can
   * manage specific StackSets within the same administrator account. For more information, see
   * Grant self-managed permissions in the CloudFormation User Guide. Valid only if the permissions
   * model is SELF_MANAGED.
   */
  administrationRoleArn?: string;
  /**
   * The name of the IAM execution role to use to create the StackSet. If you do not specify an
   * execution role, CloudFormation uses the AWSCloudFormationStackSetExecutionRole role for the
   * StackSet operation. Specify an IAM role only if you are using customized execution roles to
   * control which stack resources users and groups can include in their StackSets. Valid only if
   * the permissions model is SELF_MANAGED.
   */
  executionRoleName?: string;
  /**
   * Describes how the IAM roles required for StackSet operations are created. By default,
   * SELF-MANAGED is specified. With self-managed permissions, you must create the administrator and
   * execution roles required to deploy to target accounts. For more information, see Grant
   * self-managed permissions. With service-managed permissions, StackSets automatically creates the
   * IAM roles required to deploy to accounts managed by Organizations. For more information, see
   * Activate trusted access for StackSets with Organizations.
   */
  permissionModel?: PermissionModel;
  autoDeployment?: AutoDeployment;
  /**
   * Specifies whether you are acting as an account administrator in the organization's management
   * account or as a delegated administrator in a member account. By default, SELF is specified. Use
   * SELF for StackSets with self-managed permissions. To create a StackSet with service-managed
   * permissions while signed in to the management account, specify SELF. To create a StackSet with
   * service-managed permissions while signed in to a delegated administrator account, specify
   * DELEGATED_ADMIN. Your Amazon Web Services account must be registered as a delegated admin in
   * the management account. For more informa
   */
  callAs?: CallAsAwsCloudFormationStackSetApi;
  /**
   * A unique identifier for this CreateStackSet request. Specify this token if you plan to retry
   * requests so that CloudFormation knows that you're not attempting to create another StackSet
   * with the same name. You might retry CreateStackSet requests to ensure that CloudFormation
   * successfully received them. If you don't specify an operation ID, the SDK generates one
   * automatically.
   */
  clientRequestToken?: string;
  managedExecution?: ManagedExecution;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const actionCreateStackSetRequestSchema: Schema<ActionCreateStackSetRequest> =
  s.object<ActionCreateStackSetRequest>(
    {
      action: s.defaulted(s.literal("CreateStackSet"), "CreateStackSet"),
      version: s.defaulted(s.literal("2010-05-15"), "2010-05-15"),
      stackSetName: s.string(),
      description: s.optional(s.string()),
      templateBody: s.optional(s.string()),
      templateUrl: s.optional(s.string()),
      stackId: s.optional(s.string()),
      parameters: s.optional(s.array(s.lazy(() => parameterSchema))),
      capabilities: s.optional(s.array(s.lazy(() => capabilitySchema))),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      administrationRoleArn: s.optional(s.string()),
      executionRoleName: s.optional(s.string()),
      permissionModel: s.optional(s.lazy(() => permissionModelSchema)),
      autoDeployment: s.optional(s.lazy(() => autoDeploymentSchema)),
      callAs: s.optional(s.lazy(() => callAsAwsCloudFormationStackSetApiSchema)),
      clientRequestToken: s.optional(s.string()),
      managedExecution: s.optional(s.lazy(() => managedExecutionSchema)),
      _keysMap: {
        action: "Action",
        version: "Version",
        stackSetName: "StackSetName",
        description: "Description",
        templateBody: "TemplateBody",
        templateUrl: "TemplateURL",
        stackId: "StackId",
        parameters: "Parameters",
        capabilities: "Capabilities",
        tags: "Tags",
        administrationRoleArn: "AdministrationRoleARN",
        executionRoleName: "ExecutionRoleName",
        permissionModel: "PermissionModel",
        autoDeployment: "AutoDeployment",
        callAs: "CallAs",
        clientRequestToken: "ClientRequestToken",
        managedExecution: "ManagedExecution",
      },
    },
    { additionalProperties: s.json() },
  );
