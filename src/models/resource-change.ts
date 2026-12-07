import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actionSchema, type Action } from "./action.js";
import { moduleInfoSchema, type ModuleInfo } from "./module-info.js";
import { policyActionSchema, type PolicyAction } from "./policy-action.js";
import { replacementSchema, type Replacement } from "./replacement.js";
import { resourceChangeDetailSchema, type ResourceChangeDetail } from "./resource-change-detail.js";
import {
  resourceDriftIgnoredAttributeSchema,
  type ResourceDriftIgnoredAttribute,
} from "./resource-drift-ignored-attribute.js";
import { resourceDriftStatusSchema, type ResourceDriftStatus } from "./resource-drift-status.js";
import { scopeSchema, type Scope } from "./scope.js";

export type ResourceChange = {
  /**
   * The action that will be taken on the physical resource when the change set is executed. Delete
   * The resource will be deleted. Retain The resource will be retained. Snapshot The resource will
   * have a snapshot taken. ReplaceAndDelete The resource will be replaced and then deleted.
   * ReplaceAndRetain The resource will be replaced and then retained. ReplaceAndSnapshot The
   * resource will be replaced and then have a snapshot taken.
   */
  policyAction?: PolicyAction;
  /**
   * The action that CloudFormation takes on the resource, such as Add (adds a new resource), Modify
   * (changes a resource), Remove (deletes a resource), Import (imports a resource), Dynamic (exact
   * action for the resource can't be determined), or SyncWithActual (resource will not be changed,
   * only CloudFormation metadata will change).
   */
  action?: Action;
  /** The resource's logical ID, which is defined in the stack's template. */
  logicalResourceId?: string;
  /**
   * The resource's physical ID (resource name). Resources that you are adding don't have physical
   * IDs because they haven't been created.
   */
  physicalResourceId?: string;
  /** The type of CloudFormation resource, such as AWS::S3::Bucket. */
  resourceType?: string;
  /**
   * For the Modify action, indicates whether CloudFormation will replace the resource by creating a
   * new one and deleting the old one. This value depends on the value of the RequiresRecreation
   * property in the ResourceTargetDefinition structure. For example, if the RequiresRecreation
   * field is Always and the Evaluation field is Static, Replacement is True. If the
   * RequiresRecreation field is Always and the Evaluation field is Dynamic, Replacement is
   * Conditional. If you have multiple changes with different RequiresRecreation values, the
   * Replacement value depends on the change with the most impact. A Re
   */
  replacement?: Replacement;
  /**
   * For the Modify action, indicates which resource attribute is triggering this update, such as a
   * change in the resource attribute's Metadata, Properties, or Tags.
   */
  scope?: Scope[];
  /**
   * The drift status of the resource. Valid values: IN_SYNC – The resource matches its template
   * definition. MODIFIED – Resource properties were modified outside CloudFormation. DELETED – The
   * resource was deleted outside CloudFormation. NOT_CHECKED – CloudFormation doesn’t currently
   * return this value. UNKNOWN – Drift status could not be determined. UNSUPPORTED – Resource type
   * does not support actual state comparison. Only present for drift-aware change sets.
   */
  resourceDriftStatus?: ResourceDriftStatus;
  /** List of resource attributes for which drift was ignored. */
  resourceDriftIgnoredAttributes?: ResourceDriftIgnoredAttribute[];
  /**
   * For the Modify action, a list of ResourceChangeDetail structures that describes the changes
   * that CloudFormation will make to the resource.
   */
  details?: ResourceChangeDetail[];
  /** The change set ID of the nested change set. */
  changeSetId?: string;
  moduleInfo?: ModuleInfo;
  /**
   * An encoded JSON string that contains the context of the resource before the change is executed.
   */
  beforeContext?: string;
  /**
   * An encoded JSON string that contains the context of the resource after the change is executed.
   */
  afterContext?: string;
  /** Information about the resource's state from the previous CloudFormation deployment. */
  previousDeploymentContext?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceChangeSchema: Schema<ResourceChange> = s.object<ResourceChange>(
  {
    policyAction: s.optional(s.lazy(() => policyActionSchema)),
    action: s.optional(s.lazy(() => actionSchema)),
    logicalResourceId: s.optional(s.string()),
    physicalResourceId: s.optional(s.string()),
    resourceType: s.optional(s.string()),
    replacement: s.optional(s.lazy(() => replacementSchema)),
    scope: s.optional(s.array(s.lazy(() => scopeSchema))),
    resourceDriftStatus: s.optional(s.lazy(() => resourceDriftStatusSchema)),
    resourceDriftIgnoredAttributes: s.optional(s.array(s.lazy(() => resourceDriftIgnoredAttributeSchema))),
    details: s.optional(s.array(s.lazy(() => resourceChangeDetailSchema))),
    changeSetId: s.optional(s.string()),
    moduleInfo: s.optional(s.lazy(() => moduleInfoSchema)),
    beforeContext: s.optional(s.string()),
    afterContext: s.optional(s.string()),
    previousDeploymentContext: s.optional(s.string()),
    _keysMap: {
      policyAction: "PolicyAction",
      action: "Action",
      logicalResourceId: "LogicalResourceId",
      physicalResourceId: "PhysicalResourceId",
      resourceType: "ResourceType",
      replacement: "Replacement",
      scope: "Scope",
      resourceDriftStatus: "ResourceDriftStatus",
      resourceDriftIgnoredAttributes: "ResourceDriftIgnoredAttributes",
      details: "Details",
      changeSetId: "ChangeSetId",
      moduleInfo: "ModuleInfo",
      beforeContext: "BeforeContext",
      afterContext: "AfterContext",
      previousDeploymentContext: "PreviousDeploymentContext",
    },
  },
  { additionalProperties: s.json() },
);
