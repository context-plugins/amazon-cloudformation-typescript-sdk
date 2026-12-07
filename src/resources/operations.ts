import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionActivateOrganizationsAccessRequestSchema,
  type ActionActivateOrganizationsAccessRequest,
} from "../models/action-activate-organizations-access-request.js";
import {
  actionActivateTypeRequestSchema,
  type ActionActivateTypeRequest,
} from "../models/action-activate-type-request.js";
import {
  actionBatchDescribeTypeConfigurationsRequestSchema,
  type ActionBatchDescribeTypeConfigurationsRequest,
} from "../models/action-batch-describe-type-configurations-request.js";
import {
  actionCancelUpdateStackRequestSchema,
  type ActionCancelUpdateStackRequest,
} from "../models/action-cancel-update-stack-request.js";
import {
  actionContinueUpdateRollbackRequestSchema,
  type ActionContinueUpdateRollbackRequest,
} from "../models/action-continue-update-rollback-request.js";
import {
  actionDeactivateOrganizationsAccessRequestSchema,
  type ActionDeactivateOrganizationsAccessRequest,
} from "../models/action-deactivate-organizations-access-request.js";
import {
  actionDeactivateTypeRequestSchema,
  type ActionDeactivateTypeRequest,
} from "../models/action-deactivate-type-request.js";
import {
  actionDescribeAccountLimitsRequestSchema,
  type ActionDescribeAccountLimitsRequest,
} from "../models/action-describe-account-limits-request.js";
import {
  actionDescribeChangeSetHooksRequestSchema,
  type ActionDescribeChangeSetHooksRequest,
} from "../models/action-describe-change-set-hooks-request.js";
import {
  actionDescribeEventsRequestSchema,
  type ActionDescribeEventsRequest,
} from "../models/action-describe-events-request.js";
import {
  actionDescribeOrganizationsAccessRequestSchema,
  type ActionDescribeOrganizationsAccessRequest,
} from "../models/action-describe-organizations-access-request.js";
import {
  actionDescribePublisherRequestSchema,
  type ActionDescribePublisherRequest,
} from "../models/action-describe-publisher-request.js";
import {
  actionDescribeStackDriftDetectionStatusRequestSchema,
  type ActionDescribeStackDriftDetectionStatusRequest,
} from "../models/action-describe-stack-drift-detection-status-request.js";
import {
  actionDescribeStackEventsRequestSchema,
  type ActionDescribeStackEventsRequest,
} from "../models/action-describe-stack-events-request.js";
import {
  actionDescribeStackResourceDriftsRequestSchema,
  type ActionDescribeStackResourceDriftsRequest,
} from "../models/action-describe-stack-resource-drifts-request.js";
import {
  actionDescribeStackResourceRequestSchema,
  type ActionDescribeStackResourceRequest,
} from "../models/action-describe-stack-resource-request.js";
import {
  actionDescribeTypeRegistrationRequestSchema,
  type ActionDescribeTypeRegistrationRequest,
} from "../models/action-describe-type-registration-request.js";
import {
  actionDetectStackDriftRequestSchema,
  type ActionDetectStackDriftRequest,
} from "../models/action-detect-stack-drift-request.js";
import {
  actionDetectStackResourceDriftRequestSchema,
  type ActionDetectStackResourceDriftRequest,
} from "../models/action-detect-stack-resource-drift-request.js";
import {
  actionDetectStackSetDriftRequestSchema,
  type ActionDetectStackSetDriftRequest,
} from "../models/action-detect-stack-set-drift-request.js";
import {
  actionEstimateTemplateCostRequestSchema,
  type ActionEstimateTemplateCostRequest,
} from "../models/action-estimate-template-cost-request.js";
import {
  actionGetHookResultRequestSchema,
  type ActionGetHookResultRequest,
} from "../models/action-get-hook-result-request.js";
import {
  actionGetStackPolicyRequestSchema,
  type ActionGetStackPolicyRequest,
} from "../models/action-get-stack-policy-request.js";
import {
  actionGetTemplateSummaryRequestSchema,
  type ActionGetTemplateSummaryRequest,
} from "../models/action-get-template-summary-request.js";
import {
  actionListExportsRequestSchema,
  type ActionListExportsRequest,
} from "../models/action-list-exports-request.js";
import {
  actionListHookResultsRequestSchema,
  type ActionListHookResultsRequest,
} from "../models/action-list-hook-results-request.js";
import {
  actionListImportsRequestSchema,
  type ActionListImportsRequest,
} from "../models/action-list-imports-request.js";
import {
  actionListResourceScanRelatedResourcesRequestSchema,
  type ActionListResourceScanRelatedResourcesRequest,
} from "../models/action-list-resource-scan-related-resources-request.js";
import {
  actionListResourceScanResourcesRequestSchema,
  type ActionListResourceScanResourcesRequest,
} from "../models/action-list-resource-scan-resources-request.js";
import {
  actionListStackInstanceResourceDriftsRequestSchema,
  type ActionListStackInstanceResourceDriftsRequest,
} from "../models/action-list-stack-instance-resource-drifts-request.js";
import {
  actionListStackRefactorActionsRequestSchema,
  type ActionListStackRefactorActionsRequest,
} from "../models/action-list-stack-refactor-actions-request.js";
import {
  actionListStackSetAutoDeploymentTargetsRequestSchema,
  type ActionListStackSetAutoDeploymentTargetsRequest,
} from "../models/action-list-stack-set-auto-deployment-targets-request.js";
import {
  actionListStackSetOperationResultsRequestSchema,
  type ActionListStackSetOperationResultsRequest,
} from "../models/action-list-stack-set-operation-results-request.js";
import {
  actionListTypeRegistrationsRequestSchema,
  type ActionListTypeRegistrationsRequest,
} from "../models/action-list-type-registrations-request.js";
import {
  actionListTypeVersionsRequestSchema,
  type ActionListTypeVersionsRequest,
} from "../models/action-list-type-versions-request.js";
import {
  actionPublishTypeRequestSchema,
  type ActionPublishTypeRequest,
} from "../models/action-publish-type-request.js";
import {
  actionRecordHandlerProgressRequestSchema,
  type ActionRecordHandlerProgressRequest,
} from "../models/action-record-handler-progress-request.js";
import {
  actionRegisterPublisherRequestSchema,
  type ActionRegisterPublisherRequest,
} from "../models/action-register-publisher-request.js";
import {
  actionRollbackStackRequestSchema,
  type ActionRollbackStackRequest,
} from "../models/action-rollback-stack-request.js";
import {
  actionSetStackPolicyRequestSchema,
  type ActionSetStackPolicyRequest,
} from "../models/action-set-stack-policy-request.js";
import {
  actionSetTypeConfigurationRequestSchema,
  type ActionSetTypeConfigurationRequest,
} from "../models/action-set-type-configuration-request.js";
import {
  actionSetTypeDefaultVersionRequestSchema,
  type ActionSetTypeDefaultVersionRequest,
} from "../models/action-set-type-default-version-request.js";
import {
  actionSignalResourceRequestSchema,
  type ActionSignalResourceRequest,
} from "../models/action-signal-resource-request.js";
import {
  actionUpdateTerminationProtectionRequestSchema,
  type ActionUpdateTerminationProtectionRequest,
} from "../models/action-update-termination-protection-request.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Activate Organizations Access
   *
   * @remarks
   * Activate trusted access with Organizations. With trusted access between StackSets and
   * Organizations activated, the management account has permissions to create and manage StackSets
   * for your organization.
   *
   * @returns Success
   *
   * @throws {@link Operations.ActivateOrganizationsAccessError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  activateOrganizationsAccess(
    request: Operations.ActivateOrganizationsAccessRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ActivateOrganizationsAccessError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ActivateOrganizationsAccess"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionActivateOrganizationsAccessRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ActivateOrganizationsAccessError,
      },
      options,
    );
  }

  /**
   * Activate Type
   *
   * @remarks
   * Activates a public third-party extension, such as a resource or module, to make it available
   * for use in stack templates in your current account and Region. It can also create
   * CloudFormation Hooks, which allow you to evaluate resource configurations before CloudFormation
   * provisions them. Hooks integrate with both CloudFormation and Cloud Control API operations.
   * After you activate an extension, you can use SetTypeConfiguration to set specific properties
   * for the extension. To see which extensions have been activated, use ListTypes. To see
   * configuration details for an extension, use DescribeType. For more information, see Activate a
   * third-party public extension in your account in the CloudFormation User Guide. For information
   * about creating Hooks, see the CloudFormation Hooks User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.ActivateTypeError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  activateType(
    request: Operations.ActivateTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ActivateTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ActivateType"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionActivateTypeRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ActivateTypeError,
      },
      options,
    );
  }

  /**
   * Batch Describe Type Configurations
   *
   * @remarks
   * Returns configuration data for the specified CloudFormation extensions, from the CloudFormation
   * registry in your current account and Region. For more information, see Edit configuration data
   * for extensions in your account in the CloudFormation User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.BatchDescribeTypeConfigurationsApiError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDescribeTypeConfigurations(
    request: Operations.BatchDescribeTypeConfigurationsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.BatchDescribeTypeConfigurationsApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=BatchDescribeTypeConfigurations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionBatchDescribeTypeConfigurationsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.BatchDescribeTypeConfigurationsApiError,
      },
      options,
    );
  }

  /**
   * Cancel Update Stack
   *
   * @remarks
   * Cancels an update on the specified stack. If the call completes successfully, the stack rolls
   * back the update and reverts to the previous stack configuration. You can cancel only stacks
   * that are in the UPDATE_IN_PROGRESS state.
   *
   * @returns Success
   *
   * @throws {@link Operations.CancelUpdateStackError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelUpdateStack(
    request: Operations.CancelUpdateStackRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CancelUpdateStackError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CancelUpdateStack"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCancelUpdateStackRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CancelUpdateStackError,
      },
      options,
    );
  }

  /**
   * Continue Update Rollback
   *
   * @remarks
   * Continues rolling back a stack from UPDATE_ROLLBACK_FAILED to UPDATE_ROLLBACK_COMPLETE state.
   * Depending on the cause of the failure, you can manually fix the error and continue the
   * rollback. By continuing the rollback, you can return your stack to a working state (the
   * UPDATE_ROLLBACK_COMPLETE state) and then try to update the stack again. A stack enters the
   * UPDATE_ROLLBACK_FAILED state when CloudFormation can't roll back all changes after a failed
   * stack update. For example, this might occur when a stack attempts to roll back to an old
   * database that was deleted outside of CloudFormation. Because CloudFormation doesn't know the
   * instance was deleted, it assumes the instance still exists and attempts to roll back to it,
   * causing the update rollback to fail. For more information, see Continue rolling back an update
   * in the CloudFormation User Guide. For information for troubleshooting a failed update rollback,
   * see Update rollback failed. ForceRollback and ResourcesToSkip are mutually exclusive. For
   * details, see ContinueUpdateRollbackInput$ForceRollback.
   *
   * @returns Success
   *
   * @throws {@link Operations.ContinueUpdateRollbackError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  continueUpdateRollback(
    request: Operations.ContinueUpdateRollbackRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ContinueUpdateRollbackError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ContinueUpdateRollback"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionContinueUpdateRollbackRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ContinueUpdateRollbackError,
      },
      options,
    );
  }

  /**
   * Deactivate Organizations Access
   *
   * @remarks
   * Deactivates trusted access with Organizations. If trusted access is deactivated, the management
   * account does not have permissions to create and manage service-managed StackSets for your
   * organization.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeactivateOrganizationsAccessError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deactivateOrganizationsAccess(
    request: Operations.DeactivateOrganizationsAccessRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeactivateOrganizationsAccessError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeactivateOrganizationsAccess"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDeactivateOrganizationsAccessRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeactivateOrganizationsAccessError,
      },
      options,
    );
  }

  /**
   * Deactivate Type
   *
   * @remarks
   * Deactivates a public third-party extension, such as a resource or module, or a CloudFormation
   * Hook when you no longer use it. Deactivating an extension deletes the configuration details
   * that are associated with it. To temporarily disable a CloudFormation Hook instead, you can use
   * SetTypeConfiguration. Once deactivated, an extension can't be used in any CloudFormation
   * operation. This includes stack update operations where the stack template includes the
   * extension, even if no updates are being made to the extension. In addition, deactivated
   * extensions aren't automatically updated if a new version of the extension is released. To see
   * which extensions are currently activated, use ListTypes.
   *
   * @returns Success
   *
   * @throws {@link Operations.DeactivateTypeError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deactivateType(
    request: Operations.DeactivateTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DeactivateTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeactivateType"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeactivateTypeRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DeactivateTypeError,
      },
      options,
    );
  }

  /**
   * Describe Account Limits
   *
   * @remarks
   * Retrieves your account's CloudFormation limits, such as the maximum number of stacks that you
   * can create in your account. For more information about account limits, see Understand
   * CloudFormation quotas in the CloudFormation User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAccountLimits(
    request: Operations.DescribeAccountLimitsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeAccountLimits"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeAccountLimitsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Change Set Hooks
   *
   * @remarks
   * Returns Hook-related information for the change set and a list of changes that CloudFormation
   * makes when you run the change set.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeChangeSetHooksError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeChangeSetHooks(
    request: Operations.DescribeChangeSetHooksRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeChangeSetHooksError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeChangeSetHooks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeChangeSetHooksRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeChangeSetHooksError,
      },
      options,
    );
  }

  /**
   * Describe Events
   *
   * @remarks
   * Returns CloudFormation events based on flexible query criteria. Groups events by operation ID,
   * enabling you to focus on individual stack operations during deployment. An operation is any
   * action performed on a stack, including stack lifecycle actions (Create, Update, Delete,
   * Rollback), change set creation, nested stack creation, and automatic rollbacks triggered by
   * failures. Each operation has a unique identifier (Operation ID) and represents a discrete
   * change attempt on the stack. Returns different types of events including: Progress events -
   * Status updates during stack operation execution. Validation errors - Failures from
   * CloudFormation Early Validations. Provisioning errors - Resource creation and update failures.
   * Hook invocation errors - Failures from CloudFormation Hook during stack operations. One of
   * ChangeSetName, OperationId or StackName must be specified as input.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEvents(
    request: Operations.DescribeEventsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeEvents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeEventsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Organizations Access
   *
   * @remarks
   * Retrieves information about the account's OrganizationAccess status. This API can be called
   * either by the management account or the delegated administrator by using the CallAs parameter.
   * This API can also be called without the CallAs parameter by the management account.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeOrganizationsAccessError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeOrganizationsAccess(
    request: Operations.DescribeOrganizationsAccessRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeOrganizationsAccessError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeOrganizationsAccess"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeOrganizationsAccessRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeOrganizationsAccessError,
      },
      options,
    );
  }

  /**
   * Describe Publisher
   *
   * @remarks
   * Returns information about a CloudFormation extension publisher. If you don't supply a
   * PublisherId, and you have registered as an extension publisher, DescribePublisher returns
   * information about your own publisher account. For more information about registering as a
   * publisher, see: RegisterPublisher Publishing extensions to make them available for public use
   * in the CloudFormation Command Line Interface (CLI) User Guide
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribePublisherError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describePublisher(
    request: Operations.DescribePublisherRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribePublisherError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribePublisher"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribePublisherRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribePublisherError,
      },
      options,
    );
  }

  /**
   * Describe Stack Drift Detection Status
   *
   * @remarks
   * Returns information about a stack drift detection operation. A stack drift detection operation
   * detects whether a stack's actual configuration differs, or has drifted, from its expected
   * configuration, as defined in the stack template and any values specified as template
   * parameters. A stack is considered to have drifted if one or more of its resources have drifted.
   * For more information about stack and resource drift, see Detect unmanaged configuration changes
   * to stacks and resources with drift detection. Use DetectStackDrift to initiate a stack drift
   * detection operation. DetectStackDrift returns a StackDriftDetectionId you can use to monitor
   * the progress of the operation using DescribeStackDriftDetectionStatus. Once the drift detection
   * operation has completed, use DescribeStackResourceDrifts to return drift information about the
   * stack and its resources.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeStackDriftDetectionStatus(
    request: Operations.DescribeStackDriftDetectionStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeStackDriftDetectionStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionDescribeStackDriftDetectionStatusRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Stack Events
   *
   * @remarks
   * Returns all stack related events for a specified stack in reverse chronological order. For more
   * information about a stack's event history, see Understand CloudFormation stack creation events
   * in the CloudFormation User Guide. You can list events for stacks that have failed to create or
   * have been deleted by specifying the unique stack identifier (stack ID).
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeStackEvents(
    request: Operations.DescribeStackEventsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeStackEvents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeStackEventsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Stack Resource
   *
   * @remarks
   * Returns a description of the specified resource in the specified stack. For deleted stacks,
   * DescribeStackResource returns resource information for up to 90 days after the stack has been
   * deleted.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeStackResource(
    request: Operations.DescribeStackResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeStackResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeStackResourceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Stack Resource Drifts
   *
   * @remarks
   * Returns drift information for the resources that have been checked for drift in the specified
   * stack. This includes actual and expected configuration values for resources where
   * CloudFormation detects configuration drift. For a given stack, there will be one
   * StackResourceDrift for each stack resource that has been checked for drift. Resources that
   * haven't yet been checked for drift aren't included. Resources that don't currently support
   * drift detection aren't checked, and so not included. For a list of resources that support drift
   * detection, see Resource type support for imports and drift detection. Use
   * DetectStackResourceDrift to detect drift on individual resources, or DetectStackDrift to detect
   * drift on all supported resources for a given stack.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeStackResourceDrifts(
    request: Operations.DescribeStackResourceDriftsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeStackResourceDrifts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeStackResourceDriftsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Type Registration
   *
   * @remarks
   * Returns information about an extension's registration, including its current status and type
   * and version identifiers. When you initiate a registration request using RegisterType, you can
   * then use DescribeTypeRegistration to monitor the progress of that registration request. Once
   * the registration request has completed, use DescribeType to return detailed information about
   * an extension.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeTypeRegistrationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeTypeRegistration(
    request: Operations.DescribeTypeRegistrationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeTypeRegistrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeTypeRegistration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeTypeRegistrationRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeTypeRegistrationError,
      },
      options,
    );
  }

  /**
   * Detect Stack Drift
   *
   * @remarks
   * Detects whether a stack's actual configuration differs, or has drifted, from its expected
   * configuration, as defined in the stack template and any values specified as template
   * parameters. For each resource in the stack that supports drift detection, CloudFormation
   * compares the actual configuration of the resource with its expected template configuration.
   * Only resource properties explicitly defined in the stack template are checked for drift. A
   * stack is considered to have drifted if one or more of its resources differ from their expected
   * template configurations. For more information, see Detect unmanaged configuration changes to
   * stacks and resources with drift detection. Use DetectStackDrift to detect drift on all
   * supported resources for a given stack, or DetectStackResourceDrift to detect drift on
   * individual resources. For a list of stack resources that currently support drift detection, see
   * Resource type support for imports and drift detection. DetectStackDrift can take up to several
   * minutes, depending on the number of resources contained within the stack. Use
   * DescribeStackDriftDetectionStatus to monitor the progress of a detect stack drift operation.
   * Once the drift detection opera
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detectStackDrift(
    request: Operations.DetectStackDriftRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DetectStackDrift"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDetectStackDriftRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Detect Stack Resource Drift
   *
   * @remarks
   * Returns information about whether a resource's actual configuration differs, or has drifted,
   * from its expected configuration, as defined in the stack template and any values specified as
   * template parameters. This information includes actual and expected property values for
   * resources in which CloudFormation detects drift. Only resource properties explicitly defined in
   * the stack template are checked for drift. For more information about stack and resource drift,
   * see Detect unmanaged configuration changes to stacks and resources with drift detection. Use
   * DetectStackResourceDrift to detect drift on individual resources, or DetectStackDrift to detect
   * drift on all resources in a given stack that support drift detection. Resources that don't
   * currently support drift detection can't be checked. For a list of resources that support drift
   * detection, see Resource type support for imports and drift detection.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detectStackResourceDrift(
    request: Operations.DetectStackResourceDriftRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DetectStackResourceDrift"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDetectStackResourceDriftRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Detect Stack Set Drift
   *
   * @remarks
   * Detect drift on a StackSet. When CloudFormation performs drift detection on a StackSet, it
   * performs drift detection on the stack associated with each stack instance in the StackSet. For
   * more information, see Performing drift detection on CloudFormation StackSets.
   * DetectStackSetDrift returns the OperationId of the StackSet drift detection operation. Use this
   * operation id with DescribeStackSetOperation to monitor the progress of the drift detection
   * operation. The drift detection operation may take some time, depending on the number of stack
   * instances included in the StackSet, in addition to the number of resources included in each
   * stack. Once the operation has completed, use the following actions to return drift information:
   * Use DescribeStackSet to return detailed information about the stack set, including detailed
   * information about the last completed drift operation performed on the StackSet. (Information
   * about drift operations that are in progress isn't included.) Use ListStackInstances to return a
   * list of stack instances belonging to the StackSet, including the drift status and last drift
   * time checked of each instance. Use DescribeStackInstance to return detailed information about
   *
   * @returns Success
   *
   * @throws {@link Operations.DetectStackSetDriftError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  detectStackSetDrift(
    request: Operations.DetectStackSetDriftRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DetectStackSetDriftError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DetectStackSetDrift"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDetectStackSetDriftRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DetectStackSetDriftError,
      },
      options,
    );
  }

  /**
   * Estimate Template Cost
   *
   * @remarks
   * Returns the estimated monthly cost of a template. The return value is an Amazon Web Services
   * Simple Monthly Calculator URL with a query string that describes the resources required to run
   * the template.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  estimateTemplateCost(
    request: Operations.EstimateTemplateCostRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=EstimateTemplateCost"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionEstimateTemplateCostRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Hook Result
   *
   * @remarks
   * Retrieves detailed information and remediation guidance for a Hook invocation result. If the
   * Hook uses a KMS key to encrypt annotations, callers of the GetHookResult operation must have
   * kms:Decrypt permissions. For more information, see KMS key policy and permissions for
   * encrypting CloudFormation Hooks results at rest in the CloudFormation Hooks User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetHookResultError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getHookResult(
    request: Operations.GetHookResultRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetHookResultError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetHookResult"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetHookResultRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetHookResultError,
      },
      options,
    );
  }

  /**
   * Get Stack Policy
   *
   * @remarks
   * Returns the stack policy for a specified stack. If a stack doesn't have a policy, a null value
   * is returned.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getStackPolicy(
    request: Operations.GetStackPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetStackPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetStackPolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Get Template Summary
   *
   * @remarks
   * Returns information about a new or existing template. The GetTemplateSummary action is useful
   * for viewing parameter information, such as default parameter values and parameter types, before
   * you create or update a stack or StackSet. You can use the GetTemplateSummary action when you
   * submit a template, or you can get template information for a StackSet, or a running or deleted
   * stack. For deleted stacks, GetTemplateSummary returns the template information for up to 90
   * days after the stack has been deleted. If the template doesn't exist, a ValidationError is
   * returned.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetTemplateSummaryError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getTemplateSummary(
    request: Operations.GetTemplateSummaryRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetTemplateSummaryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetTemplateSummary"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetTemplateSummaryRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetTemplateSummaryError,
      },
      options,
    );
  }

  /**
   * List Exports
   *
   * @remarks
   * Lists all exported output values in the account and Region in which you call this action. Use
   * this action to see the exported output values that you can import into other stacks. To import
   * values, use the Fn::ImportValue function. For more information, see Get exported outputs from a
   * deployed CloudFormation stack.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listExports(
    request: Operations.ListExportsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListExports"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListExportsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List Hook Results
   *
   * @remarks
   * Returns summaries of invoked Hooks. For more information, see View invocation summaries for
   * CloudFormation Hooks in the CloudFormation Hooks User Guide. This operation supports the
   * following parameter combinations: No parameters: Returns all Hook invocation summaries. TypeArn
   * only: Returns summaries for a specific Hook. TypeArn and Status: Returns summaries for a
   * specific Hook filtered by status. TargetId and TargetType: Returns summaries for a specific
   * Hook invocation target.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListHookResultsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listHookResults(
    request: Operations.ListHookResultsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListHookResultsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListHookResults"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListHookResultsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListHookResultsError,
      },
      options,
    );
  }

  /**
   * List Imports
   *
   * @remarks
   * Lists all stacks that are importing an exported output value. To modify or remove an exported
   * output value, first use this action to see which stacks are using it. To see the exported
   * output values in your account, see ListExports. For more information about importing an
   * exported output value, see the Fn::ImportValue function.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listImports(
    request: Operations.ListImportsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListImports"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListImportsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List Resource Scan Related Resources
   *
   * @remarks
   * Lists the related resources for a list of resources from a resource scan. The response
   * indicates whether each returned resource is already managed by CloudFormation.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListResourceScanRelatedResourcesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listResourceScanRelatedResources(
    request: Operations.ListResourceScanRelatedResourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListResourceScanRelatedResourcesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListResourceScanRelatedResources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionListResourceScanRelatedResourcesRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListResourceScanRelatedResourcesError,
      },
      options,
    );
  }

  /**
   * List Resource Scan Resources
   *
   * @remarks
   * Lists the resources from a resource scan. The results can be filtered by resource identifier,
   * resource type prefix, tag key, and tag value. Only resources that match all specified filters
   * are returned. The response indicates whether each returned resource is already managed by
   * CloudFormation.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListResourceScanResourcesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listResourceScanResources(
    request: Operations.ListResourceScanResourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListResourceScanResourcesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListResourceScanResources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionListResourceScanResourcesRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListResourceScanResourcesError,
      },
      options,
    );
  }

  /**
   * List Stack Instance Resource Drifts
   *
   * @remarks
   * Returns drift information for resources in a stack instance. ListStackInstanceResourceDrifts
   * returns drift information for the most recent drift detection operation. If an operation is in
   * progress, it may only return partial results.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListStackInstanceResourceDriftsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listStackInstanceResourceDrifts(
    request: Operations.ListStackInstanceResourceDriftsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListStackInstanceResourceDriftsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListStackInstanceResourceDrifts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionListStackInstanceResourceDriftsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListStackInstanceResourceDriftsError,
      },
      options,
    );
  }

  /**
   * List Stack Refactor Actions
   *
   * @remarks
   * Lists the stack refactor actions that will be taken after calling the ExecuteStackRefactor
   * action.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listStackRefactorActions(
    request: Operations.ListStackRefactorActionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListStackRefactorActions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionListStackRefactorActionsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * List Stack Set Auto Deployment Targets
   *
   * @remarks
   * Returns summary information about deployment targets for a StackSet.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListStackSetAutoDeploymentTargetsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listStackSetAutoDeploymentTargets(
    request: Operations.ListStackSetAutoDeploymentTargetsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListStackSetAutoDeploymentTargetsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListStackSetAutoDeploymentTargets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            {
              name: "body",
              value: request.body2,
              schema: actionListStackSetAutoDeploymentTargetsRequestSchema,
            },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListStackSetAutoDeploymentTargetsError,
      },
      options,
    );
  }

  /**
   * List Stack Set Operation Results
   *
   * @remarks
   * Returns summary information about the results of a StackSet operation. This API provides
   * eventually consistent reads meaning it may take some time but will eventually return the most
   * up-to-date data.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListStackSetOperationResultsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listStackSetOperationResults(
    request: Operations.ListStackSetOperationResultsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListStackSetOperationResultsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListStackSetOperationResults"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionListStackSetOperationResultsRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListStackSetOperationResultsError,
      },
      options,
    );
  }

  /**
   * List Type Registrations
   *
   * @remarks
   * Returns a list of registration tokens for the specified extension(s).
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTypeRegistrationsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTypeRegistrations(
    request: Operations.ListTypeRegistrationsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListTypeRegistrationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListTypeRegistrations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListTypeRegistrationsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListTypeRegistrationsError,
      },
      options,
    );
  }

  /**
   * List Type Versions
   *
   * @remarks
   * Returns summary information about the versions of an extension.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListTypeVersionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTypeVersions(
    request: Operations.ListTypeVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListTypeVersionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListTypeVersions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListTypeVersionsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListTypeVersionsError,
      },
      options,
    );
  }

  /**
   * Publish Type
   *
   * @remarks
   * Publishes the specified extension to the CloudFormation registry as a public extension in this
   * Region. Public extensions are available for use by all CloudFormation users. For more
   * information about publishing extensions, see Publishing extensions to make them available for
   * public use in the CloudFormation Command Line Interface (CLI) User Guide. To publish an
   * extension, you must be registered as a publisher with CloudFormation. For more information, see
   * RegisterPublisher.
   *
   * @returns Success
   *
   * @throws {@link Operations.PublishTypeError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  publishType(
    request: Operations.PublishTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PublishTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=PublishType"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionPublishTypeRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PublishTypeError,
      },
      options,
    );
  }

  /**
   * Record Handler Progress
   *
   * @remarks
   * Reports progress of a resource handler to CloudFormation. Reserved for use by the
   * CloudFormation CLI. Don't use this API in your code.
   *
   * @returns Success
   *
   * @throws {@link Operations.RecordHandlerProgressError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  recordHandlerProgress(
    request: Operations.RecordHandlerProgressRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RecordHandlerProgressError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RecordHandlerProgress"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRecordHandlerProgressRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RecordHandlerProgressError,
      },
      options,
    );
  }

  /**
   * Register Publisher
   *
   * @remarks
   * Registers your account as a publisher of public extensions in the CloudFormation registry.
   * Public extensions are available for use by all CloudFormation users. This publisher ID applies
   * to your account in all Amazon Web Services Regions. For information about requirements for
   * registering as a public extension publisher, see Prerequisite: Registering your account to
   * publish CloudFormation extensions in the CloudFormation Command Line Interface (CLI) User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.RegisterPublisherError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  registerPublisher(
    request: Operations.RegisterPublisherRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RegisterPublisherError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RegisterPublisher"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRegisterPublisherRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RegisterPublisherError,
      },
      options,
    );
  }

  /**
   * Rollback Stack
   *
   * @remarks
   * When specifying RollbackStack, you preserve the state of previously provisioned resources when
   * an operation fails. You can check the status of the stack through the DescribeStacks operation.
   * Rolls back the specified stack to the last known stable state from CREATE_FAILED or
   * UPDATE_FAILED stack statuses. This operation will delete a stack if it doesn't contain a last
   * known stable state. A last known stable state includes any status in a *_COMPLETE. This
   * includes the following stack statuses. CREATE_COMPLETE UPDATE_COMPLETE UPDATE_ROLLBACK_COMPLETE
   * IMPORT_COMPLETE IMPORT_ROLLBACK_COMPLETE
   *
   * @returns Success
   *
   * @throws {@link Operations.RollbackStackError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  rollbackStack(
    request: Operations.RollbackStackRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RollbackStackError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RollbackStack"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRollbackStackRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RollbackStackError,
      },
      options,
    );
  }

  /**
   * Set Stack Policy
   *
   * @remarks
   * Sets a stack policy for a specified stack.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  setStackPolicy(
    request: Operations.SetStackPolicyRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SetStackPolicy"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionSetStackPolicyRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Set Type Configuration
   *
   * @remarks
   * Specifies the configuration data for a CloudFormation extension, such as a resource or Hook, in
   * the given account and Region. For more information, see Edit configuration data for extensions
   * in your account in the CloudFormation User Guide. To view the current configuration data for an
   * extension, refer to the ConfigurationSchema element of DescribeType. It's strongly recommended
   * that you use dynamic references to restrict sensitive configuration definitions, such as
   * third-party credentials. For more information, see Specify values stored in other services
   * using dynamic references in the CloudFormation User Guide. For more information about setting
   * the configuration data for resource types, see Defining the account-level configuration of an
   * extension in the CloudFormation Command Line Interface (CLI) User Guide. For more information
   * about setting the configuration data for Hooks, see the CloudFormation Hooks User Guide.
   *
   * @returns Success
   *
   * @throws {@link Operations.SetTypeConfigurationError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  setTypeConfiguration(
    request: Operations.SetTypeConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SetTypeConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SetTypeConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionSetTypeConfigurationRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SetTypeConfigurationError,
      },
      options,
    );
  }

  /**
   * Set Type Default Version
   *
   * @remarks
   * Specify the default version of an extension. The default version of an extension will be used
   * in CloudFormation operations.
   *
   * @returns Success
   *
   * @throws {@link Operations.SetTypeDefaultVersionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  setTypeDefaultVersion(
    request: Operations.SetTypeDefaultVersionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SetTypeDefaultVersionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SetTypeDefaultVersion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionSetTypeDefaultVersionRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SetTypeDefaultVersionError,
      },
      options,
    );
  }

  /**
   * Signal Resource
   *
   * @remarks
   * Sends a signal to the specified resource with a success or failure status. You can use the
   * SignalResource operation in conjunction with a creation policy or update policy. CloudFormation
   * doesn't proceed with a stack creation or update until resources receive the required number of
   * signals or the timeout period is exceeded. The SignalResource operation is useful in cases
   * where you want to send signals from anywhere other than an Amazon EC2 instance.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  signalResource(
    request: Operations.SignalResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=SignalResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionSignalResourceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Update Termination Protection
   *
   * @remarks
   * Updates termination protection for the specified stack. If a user attempts to delete a stack
   * with termination protection enabled, the operation fails and the stack remains unchanged. For
   * more information, see Protect a CloudFormation stack from being deleted in the CloudFormation
   * User Guide. For nested stacks, termination protection is set on the root stack and can't be
   * changed directly on the nested stack.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateTerminationProtection(
    request: Operations.UpdateTerminationProtectionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateTerminationProtection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionUpdateTerminationProtectionRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type ActivateOrganizationsAccessRequest = {
    body2: ActionActivateOrganizationsAccessRequest;
  };

  export class ActivateOrganizationsAccessError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ActivateOrganizationsAccessError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ActivateTypeRequest = {
    body2: ActionActivateTypeRequest;
  };

  export class ActivateTypeError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ActivateTypeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type BatchDescribeTypeConfigurationsRequest = {
    body2: ActionBatchDescribeTypeConfigurationsRequest;
  };

  export class BatchDescribeTypeConfigurationsApiError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchDescribeTypeConfigurationsApiError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type CancelUpdateStackRequest = {
    body2: ActionCancelUpdateStackRequest;
  };

  export class CancelUpdateStackError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CancelUpdateStackError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ContinueUpdateRollbackRequest = {
    body2: ActionContinueUpdateRollbackRequest;
  };

  export class ContinueUpdateRollbackError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ContinueUpdateRollbackError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeactivateOrganizationsAccessRequest = {
    body2: ActionDeactivateOrganizationsAccessRequest;
  };

  export class DeactivateOrganizationsAccessError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeactivateOrganizationsAccessError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DeactivateTypeRequest = {
    body2: ActionDeactivateTypeRequest;
  };

  export class DeactivateTypeError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeactivateTypeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAccountLimitsRequest = {
    body2: ActionDescribeAccountLimitsRequest;
  };

  export type DescribeChangeSetHooksRequest = {
    body2: ActionDescribeChangeSetHooksRequest;
  };

  export class DescribeChangeSetHooksError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeChangeSetHooksError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEventsRequest = {
    body2: ActionDescribeEventsRequest;
  };

  export type DescribeOrganizationsAccessRequest = {
    body2: ActionDescribeOrganizationsAccessRequest;
  };

  export class DescribeOrganizationsAccessError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeOrganizationsAccessError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribePublisherRequest = {
    body2: ActionDescribePublisherRequest;
  };

  export class DescribePublisherError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribePublisherError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeStackDriftDetectionStatusRequest = {
    body2: ActionDescribeStackDriftDetectionStatusRequest;
  };

  export type DescribeStackEventsRequest = {
    body2: ActionDescribeStackEventsRequest;
  };

  export type DescribeStackResourceRequest = {
    body2: ActionDescribeStackResourceRequest;
  };

  export type DescribeStackResourceDriftsRequest = {
    body2: ActionDescribeStackResourceDriftsRequest;
  };

  export type DescribeTypeRegistrationRequest = {
    body2: ActionDescribeTypeRegistrationRequest;
  };

  export class DescribeTypeRegistrationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTypeRegistrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DetectStackDriftRequest = {
    body2: ActionDetectStackDriftRequest;
  };

  export type DetectStackResourceDriftRequest = {
    body2: ActionDetectStackResourceDriftRequest;
  };

  export type DetectStackSetDriftRequest = {
    body2: ActionDetectStackSetDriftRequest;
  };

  export class DetectStackSetDriftError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DetectStackSetDriftError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type EstimateTemplateCostRequest = {
    body2: ActionEstimateTemplateCostRequest;
  };

  export type GetHookResultRequest = {
    body2: ActionGetHookResultRequest;
  };

  export class GetHookResultError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetHookResultError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetStackPolicyRequest = {
    body2: ActionGetStackPolicyRequest;
  };

  export type GetTemplateSummaryRequest = {
    body2: ActionGetTemplateSummaryRequest;
  };

  export class GetTemplateSummaryError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetTemplateSummaryError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListExportsRequest = {
    body2: ActionListExportsRequest;
  };

  export type ListHookResultsRequest = {
    body2: ActionListHookResultsRequest;
  };

  export class ListHookResultsError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListHookResultsError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListImportsRequest = {
    body2: ActionListImportsRequest;
  };

  export type ListResourceScanRelatedResourcesRequest = {
    body2: ActionListResourceScanRelatedResourcesRequest;
  };

  export class ListResourceScanRelatedResourcesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListResourceScanRelatedResourcesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListResourceScanResourcesRequest = {
    body2: ActionListResourceScanResourcesRequest;
  };

  export class ListResourceScanResourcesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListResourceScanResourcesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListStackInstanceResourceDriftsRequest = {
    body2: ActionListStackInstanceResourceDriftsRequest;
  };

  export class ListStackInstanceResourceDriftsError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListStackInstanceResourceDriftsError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListStackRefactorActionsRequest = {
    body2: ActionListStackRefactorActionsRequest;
  };

  export type ListStackSetAutoDeploymentTargetsRequest = {
    body2: ActionListStackSetAutoDeploymentTargetsRequest;
  };

  export class ListStackSetAutoDeploymentTargetsError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListStackSetAutoDeploymentTargetsError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListStackSetOperationResultsRequest = {
    body2: ActionListStackSetOperationResultsRequest;
  };

  export class ListStackSetOperationResultsError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListStackSetOperationResultsError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListTypeRegistrationsRequest = {
    body2: ActionListTypeRegistrationsRequest;
  };

  export class ListTypeRegistrationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTypeRegistrationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTypeVersionsRequest = {
    body2: ActionListTypeVersionsRequest;
  };

  export class ListTypeVersionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTypeVersionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PublishTypeRequest = {
    body2: ActionPublishTypeRequest;
  };

  export class PublishTypeError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<PublishTypeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type RecordHandlerProgressRequest = {
    body2: ActionRecordHandlerProgressRequest;
  };

  export class RecordHandlerProgressError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RecordHandlerProgressError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RegisterPublisherRequest = {
    body2: ActionRegisterPublisherRequest;
  };

  export class RegisterPublisherError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RegisterPublisherError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RollbackStackRequest = {
    body2: ActionRollbackStackRequest;
  };

  export class RollbackStackError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RollbackStackError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type SetStackPolicyRequest = {
    body2: ActionSetStackPolicyRequest;
  };

  export type SetTypeConfigurationRequest = {
    body2: ActionSetTypeConfigurationRequest;
  };

  export class SetTypeConfigurationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SetTypeConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type SetTypeDefaultVersionRequest = {
    body2: ActionSetTypeDefaultVersionRequest;
  };

  export class SetTypeDefaultVersionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<SetTypeDefaultVersionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type SignalResourceRequest = {
    body2: ActionSignalResourceRequest;
  };

  export type UpdateTerminationProtectionRequest = {
    body2: ActionUpdateTerminationProtectionRequest;
  };
}
