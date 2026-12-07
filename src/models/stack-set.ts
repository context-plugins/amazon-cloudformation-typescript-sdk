import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { autoDeploymentSchema, type AutoDeployment } from "./auto-deployment.js";
import { capabilitySchema, type Capability } from "./capability.js";
import { managedExecutionSchema, type ManagedExecution } from "./managed-execution.js";
import { parameterSchema, type Parameter } from "./parameter.js";
import {
  permissionModelVariantItcvzhSchema,
  type PermissionModelVariantItcvzh,
} from "./permission-model-variant-itcvzh.js";
import {
  stackSetDriftDetectionDetailsSchema,
  type StackSetDriftDetectionDetails,
} from "./stack-set-drift-detection-details.js";
import {
  statusAwsCloudFormationStackSetApiSchema,
  type StatusAwsCloudFormationStackSetApi,
} from "./status-aws-cloud-formation-stack-set-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type StackSet = {
  /** The name that's associated with the StackSet. */
  stackSetName?: string;
  /** The ID of the StackSet. */
  stackSetId?: string;
  /** A description of the StackSet that you specify when the StackSet is created or updated. */
  description?: string;
  /** The status of the StackSet. */
  status?: StatusAwsCloudFormationStackSetApi;
  /**
   * The structure that contains the body of the template that was used to create or update the
   * StackSet.
   */
  templateBody?: string;
  /** A list of input parameters for a StackSet. */
  parameters?: Parameter[];
  /**
   * The capabilities that are allowed in the StackSet. Some StackSet templates might include
   * resources that can affect permissions in your Amazon Web Services account—for example, by
   * creating new Identity and Access Management (IAM) users. For more information, see
   * Acknowledging IAM resources in CloudFormation templates.
   */
  capabilities?: Capability[];
  /**
   * A list of tags that specify information about the StackSet. A maximum number of 50 tags can be
   * specified.
   */
  tags?: Tag[];
  /** The Amazon Resource Name (ARN) of the StackSet. */
  stackSetArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role used to create or update the stack set. Use
   * customized administrator roles to control which users or groups can manage specific StackSets
   * within the same administrator account. For more information, see Prerequisites for using
   * CloudFormation StackSets in the CloudFormation User Guide.
   */
  administrationRoleArn?: string;
  /**
   * The name of the IAM execution role used to create or update the StackSet. Use customized
   * execution roles to control which stack resources users and groups can include in their
   * StackSets.
   */
  executionRoleName?: string;
  stackSetDriftDetectionDetails?: StackSetDriftDetectionDetails;
  autoDeployment?: AutoDeployment;
  /**
   * Describes how the IAM roles required for StackSet operations are created. With self-managed
   * permissions, you must create the administrator and execution roles required to deploy to target
   * accounts. For more information, see Grant self-managed permissions. With service-managed
   * permissions, StackSets automatically creates the IAM roles required to deploy to accounts
   * managed by Organizations. For more information, see Activate trusted access for StackSets with
   * Organizations.
   */
  permissionModel?: PermissionModelVariantItcvzh;
  /**
   * [Service-managed permissions] The organization root ID or organizational unit (OU) IDs that you
   * specified for DeploymentTargets.
   */
  organizationalUnitIds?: string[];
  managedExecution?: ManagedExecution;
  /**
   * Returns a list of all Amazon Web Services Regions the given StackSet has stack instances
   * deployed in. The Amazon Web Services Regions list output is in no particular order.
   */
  regions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stackSetSchema: Schema<StackSet> = s.object<StackSet>(
  {
    stackSetName: s.optional(s.string()),
    stackSetId: s.optional(s.string()),
    description: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusAwsCloudFormationStackSetApiSchema)),
    templateBody: s.optional(s.string()),
    parameters: s.optional(s.array(s.lazy(() => parameterSchema))),
    capabilities: s.optional(s.array(s.lazy(() => capabilitySchema))),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    stackSetArn: s.optional(s.string()),
    administrationRoleArn: s.optional(s.string()),
    executionRoleName: s.optional(s.string()),
    stackSetDriftDetectionDetails: s.optional(s.lazy(() => stackSetDriftDetectionDetailsSchema)),
    autoDeployment: s.optional(s.lazy(() => autoDeploymentSchema)),
    permissionModel: s.optional(s.lazy(() => permissionModelVariantItcvzhSchema)),
    organizationalUnitIds: s.optional(s.array(s.string())),
    managedExecution: s.optional(s.lazy(() => managedExecutionSchema)),
    regions: s.optional(s.array(s.string())),
    _keysMap: {
      stackSetName: "StackSetName",
      stackSetId: "StackSetId",
      description: "Description",
      status: "Status",
      templateBody: "TemplateBody",
      parameters: "Parameters",
      capabilities: "Capabilities",
      tags: "Tags",
      stackSetArn: "StackSetARN",
      administrationRoleArn: "AdministrationRoleARN",
      executionRoleName: "ExecutionRoleName",
      stackSetDriftDetectionDetails: "StackSetDriftDetectionDetails",
      autoDeployment: "AutoDeployment",
      permissionModel: "PermissionModel",
      organizationalUnitIds: "OrganizationalUnitIds",
      managedExecution: "ManagedExecution",
      regions: "Regions",
    },
  },
  { additionalProperties: s.json() },
);
