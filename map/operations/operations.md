<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 44 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudformation`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### activateOrganizationsAccess

- **Signature**: `activateOrganizationsAccess(request: Operations.ActivateOrganizationsAccessRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ActivateOrganizationsAccessError>`
- **Wire**: `POST /?Action=ActivateOrganizationsAccess`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.ActivateOrganizationsAccessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ActivateOrganizationsAccessRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionActivateOrganizationsAccessRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionActivateOrganizationsAccessRequest` | `actionActivateOrganizationsAccessRequestSchema` | `src/models/action-activate-organizations-access-request.ts` |

### activateType

- **Signature**: `activateType(request: Operations.ActivateTypeRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ActivateTypeError>`
- **Wire**: `POST /?Action=ActivateType`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.ActivateTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ActivateTypeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionActivateTypeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionActivateTypeRequest` | `actionActivateTypeRequestSchema` | `src/models/action-activate-type-request.ts` |

### batchDescribeTypeConfigurations

- **Signature**: `batchDescribeTypeConfigurations(request: Operations.BatchDescribeTypeConfigurationsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.BatchDescribeTypeConfigurationsApiError>`
- **Wire**: `POST /?Action=BatchDescribeTypeConfigurations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.BatchDescribeTypeConfigurationsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.BatchDescribeTypeConfigurationsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionBatchDescribeTypeConfigurationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionBatchDescribeTypeConfigurationsRequest` | `actionBatchDescribeTypeConfigurationsRequestSchema` | `src/models/action-batch-describe-type-configurations-request.ts` |

### cancelUpdateStack

- **Signature**: `cancelUpdateStack(request: Operations.CancelUpdateStackRequest, options?: RequestOptions): ApiPromise<undefined, Operations.CancelUpdateStackError>`
- **Wire**: `POST /?Action=CancelUpdateStack`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.CancelUpdateStackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CancelUpdateStackRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCancelUpdateStackRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCancelUpdateStackRequest` | `actionCancelUpdateStackRequestSchema` | `src/models/action-cancel-update-stack-request.ts` |

### continueUpdateRollback

- **Signature**: `continueUpdateRollback(request: Operations.ContinueUpdateRollbackRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ContinueUpdateRollbackError>`
- **Wire**: `POST /?Action=ContinueUpdateRollback`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.ContinueUpdateRollbackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ContinueUpdateRollbackRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionContinueUpdateRollbackRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionContinueUpdateRollbackRequest` | `actionContinueUpdateRollbackRequestSchema` | `src/models/action-continue-update-rollback-request.ts` |

### deactivateOrganizationsAccess

- **Signature**: `deactivateOrganizationsAccess(request: Operations.DeactivateOrganizationsAccessRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DeactivateOrganizationsAccessError>`
- **Wire**: `POST /?Action=DeactivateOrganizationsAccess`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.DeactivateOrganizationsAccessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeactivateOrganizationsAccessRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeactivateOrganizationsAccessRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeactivateOrganizationsAccessRequest` | `actionDeactivateOrganizationsAccessRequestSchema` | `src/models/action-deactivate-organizations-access-request.ts` |

### deactivateType

- **Signature**: `deactivateType(request: Operations.DeactivateTypeRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DeactivateTypeError>`
- **Wire**: `POST /?Action=DeactivateType`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.DeactivateTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DeactivateTypeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeactivateTypeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeactivateTypeRequest` | `actionDeactivateTypeRequestSchema` | `src/models/action-deactivate-type-request.ts` |

### describeAccountLimits

- **Signature**: `describeAccountLimits(request: Operations.DescribeAccountLimitsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeAccountLimits`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeAccountLimitsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeAccountLimitsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeAccountLimitsRequest` | `actionDescribeAccountLimitsRequestSchema` | `src/models/action-describe-account-limits-request.ts` |

### describeChangeSetHooks

- **Signature**: `describeChangeSetHooks(request: Operations.DescribeChangeSetHooksRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeChangeSetHooksError>`
- **Wire**: `POST /?Action=DescribeChangeSetHooks`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.DescribeChangeSetHooksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeChangeSetHooksRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeChangeSetHooksRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeChangeSetHooksRequest` | `actionDescribeChangeSetHooksRequestSchema` | `src/models/action-describe-change-set-hooks-request.ts` |

### describeEvents

- **Signature**: `describeEvents(request: Operations.DescribeEventsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeEvents`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeEventsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeEventsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeEventsRequest` | `actionDescribeEventsRequestSchema` | `src/models/action-describe-events-request.ts` |

### describeOrganizationsAccess

- **Signature**: `describeOrganizationsAccess(request: Operations.DescribeOrganizationsAccessRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeOrganizationsAccessError>`
- **Wire**: `POST /?Action=DescribeOrganizationsAccess`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.DescribeOrganizationsAccessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeOrganizationsAccessRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeOrganizationsAccessRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeOrganizationsAccessRequest` | `actionDescribeOrganizationsAccessRequestSchema` | `src/models/action-describe-organizations-access-request.ts` |

### describePublisher

- **Signature**: `describePublisher(request: Operations.DescribePublisherRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribePublisherError>`
- **Wire**: `POST /?Action=DescribePublisher`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.DescribePublisherError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribePublisherRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribePublisherRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribePublisherRequest` | `actionDescribePublisherRequestSchema` | `src/models/action-describe-publisher-request.ts` |

### describeStackDriftDetectionStatus

- **Signature**: `describeStackDriftDetectionStatus(request: Operations.DescribeStackDriftDetectionStatusRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeStackDriftDetectionStatus`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeStackDriftDetectionStatusRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeStackDriftDetectionStatusRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeStackDriftDetectionStatusRequest` | `actionDescribeStackDriftDetectionStatusRequestSchema` | `src/models/action-describe-stack-drift-detection-status-request.ts` |

### describeStackEvents

- **Signature**: `describeStackEvents(request: Operations.DescribeStackEventsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeStackEvents`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeStackEventsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeStackEventsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeStackEventsRequest` | `actionDescribeStackEventsRequestSchema` | `src/models/action-describe-stack-events-request.ts` |

### describeStackResource

- **Signature**: `describeStackResource(request: Operations.DescribeStackResourceRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeStackResource`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeStackResourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeStackResourceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeStackResourceRequest` | `actionDescribeStackResourceRequestSchema` | `src/models/action-describe-stack-resource-request.ts` |

### describeStackResourceDrifts

- **Signature**: `describeStackResourceDrifts(request: Operations.DescribeStackResourceDriftsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeStackResourceDrifts`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DescribeStackResourceDriftsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeStackResourceDriftsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeStackResourceDriftsRequest` | `actionDescribeStackResourceDriftsRequestSchema` | `src/models/action-describe-stack-resource-drifts-request.ts` |

### describeTypeRegistration

- **Signature**: `describeTypeRegistration(request: Operations.DescribeTypeRegistrationRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeTypeRegistrationError>`
- **Wire**: `POST /?Action=DescribeTypeRegistration`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.DescribeTypeRegistrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeTypeRegistrationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTypeRegistrationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTypeRegistrationRequest` | `actionDescribeTypeRegistrationRequestSchema` | `src/models/action-describe-type-registration-request.ts` |

### detectStackDrift

- **Signature**: `detectStackDrift(request: Operations.DetectStackDriftRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DetectStackDrift`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DetectStackDriftRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDetectStackDriftRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDetectStackDriftRequest` | `actionDetectStackDriftRequestSchema` | `src/models/action-detect-stack-drift-request.ts` |

### detectStackResourceDrift

- **Signature**: `detectStackResourceDrift(request: Operations.DetectStackResourceDriftRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DetectStackResourceDrift`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.DetectStackResourceDriftRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDetectStackResourceDriftRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDetectStackResourceDriftRequest` | `actionDetectStackResourceDriftRequestSchema` | `src/models/action-detect-stack-resource-drift-request.ts` |

### detectStackSetDrift

- **Signature**: `detectStackSetDrift(request: Operations.DetectStackSetDriftRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DetectStackSetDriftError>`
- **Wire**: `POST /?Action=DetectStackSetDrift`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.DetectStackSetDriftError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DetectStackSetDriftRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDetectStackSetDriftRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDetectStackSetDriftRequest` | `actionDetectStackSetDriftRequestSchema` | `src/models/action-detect-stack-set-drift-request.ts` |

### estimateTemplateCost

- **Signature**: `estimateTemplateCost(request: Operations.EstimateTemplateCostRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=EstimateTemplateCost`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.EstimateTemplateCostRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionEstimateTemplateCostRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionEstimateTemplateCostRequest` | `actionEstimateTemplateCostRequestSchema` | `src/models/action-estimate-template-cost-request.ts` |

### getHookResult

- **Signature**: `getHookResult(request: Operations.GetHookResultRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetHookResultError>`
- **Wire**: `POST /?Action=GetHookResult`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.GetHookResultError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetHookResultRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetHookResultRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetHookResultRequest` | `actionGetHookResultRequestSchema` | `src/models/action-get-hook-result-request.ts` |

### getStackPolicy

- **Signature**: `getStackPolicy(request: Operations.GetStackPolicyRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=GetStackPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.GetStackPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetStackPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetStackPolicyRequest` | `actionGetStackPolicyRequestSchema` | `src/models/action-get-stack-policy-request.ts` |

### getTemplateSummary

- **Signature**: `getTemplateSummary(request: Operations.GetTemplateSummaryRequest, options?: RequestOptions): ApiPromise<undefined, Operations.GetTemplateSummaryError>`
- **Wire**: `POST /?Action=GetTemplateSummary`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.GetTemplateSummaryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetTemplateSummaryRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetTemplateSummaryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetTemplateSummaryRequest` | `actionGetTemplateSummaryRequestSchema` | `src/models/action-get-template-summary-request.ts` |

### listExports

- **Signature**: `listExports(request: Operations.ListExportsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ListExports`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ListExportsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListExportsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListExportsRequest` | `actionListExportsRequestSchema` | `src/models/action-list-exports-request.ts` |

### listHookResults

- **Signature**: `listHookResults(request: Operations.ListHookResultsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListHookResultsError>`
- **Wire**: `POST /?Action=ListHookResults`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.ListHookResultsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListHookResultsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListHookResultsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListHookResultsRequest` | `actionListHookResultsRequestSchema` | `src/models/action-list-hook-results-request.ts` |

### listImports

- **Signature**: `listImports(request: Operations.ListImportsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ListImports`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ListImportsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListImportsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListImportsRequest` | `actionListImportsRequestSchema` | `src/models/action-list-imports-request.ts` |

### listResourceScanRelatedResources

- **Signature**: `listResourceScanRelatedResources(request: Operations.ListResourceScanRelatedResourcesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListResourceScanRelatedResourcesError>`
- **Wire**: `POST /?Action=ListResourceScanRelatedResources`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.ListResourceScanRelatedResourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListResourceScanRelatedResourcesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListResourceScanRelatedResourcesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListResourceScanRelatedResourcesRequest` | `actionListResourceScanRelatedResourcesRequestSchema` | `src/models/action-list-resource-scan-related-resources-request.ts` |

### listResourceScanResources

- **Signature**: `listResourceScanResources(request: Operations.ListResourceScanResourcesRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListResourceScanResourcesError>`
- **Wire**: `POST /?Action=ListResourceScanResources`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.ListResourceScanResourcesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListResourceScanResourcesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListResourceScanResourcesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListResourceScanResourcesRequest` | `actionListResourceScanResourcesRequestSchema` | `src/models/action-list-resource-scan-resources-request.ts` |

### listStackInstanceResourceDrifts

- **Signature**: `listStackInstanceResourceDrifts(request: Operations.ListStackInstanceResourceDriftsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListStackInstanceResourceDriftsError>`
- **Wire**: `POST /?Action=ListStackInstanceResourceDrifts`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.ListStackInstanceResourceDriftsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListStackInstanceResourceDriftsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListStackInstanceResourceDriftsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListStackInstanceResourceDriftsRequest` | `actionListStackInstanceResourceDriftsRequestSchema` | `src/models/action-list-stack-instance-resource-drifts-request.ts` |

### listStackRefactorActions

- **Signature**: `listStackRefactorActions(request: Operations.ListStackRefactorActionsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ListStackRefactorActions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.ListStackRefactorActionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListStackRefactorActionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListStackRefactorActionsRequest` | `actionListStackRefactorActionsRequestSchema` | `src/models/action-list-stack-refactor-actions-request.ts` |

### listStackSetAutoDeploymentTargets

- **Signature**: `listStackSetAutoDeploymentTargets(request: Operations.ListStackSetAutoDeploymentTargetsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListStackSetAutoDeploymentTargetsError>`
- **Wire**: `POST /?Action=ListStackSetAutoDeploymentTargets`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.ListStackSetAutoDeploymentTargetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListStackSetAutoDeploymentTargetsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListStackSetAutoDeploymentTargetsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListStackSetAutoDeploymentTargetsRequest` | `actionListStackSetAutoDeploymentTargetsRequestSchema` | `src/models/action-list-stack-set-auto-deployment-targets-request.ts` |

### listStackSetOperationResults

- **Signature**: `listStackSetOperationResults(request: Operations.ListStackSetOperationResultsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListStackSetOperationResultsError>`
- **Wire**: `POST /?Action=ListStackSetOperationResults`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.ListStackSetOperationResultsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListStackSetOperationResultsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListStackSetOperationResultsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListStackSetOperationResultsRequest` | `actionListStackSetOperationResultsRequestSchema` | `src/models/action-list-stack-set-operation-results-request.ts` |

### listTypeRegistrations

- **Signature**: `listTypeRegistrations(request: Operations.ListTypeRegistrationsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListTypeRegistrationsError>`
- **Wire**: `POST /?Action=ListTypeRegistrations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.ListTypeRegistrationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTypeRegistrationsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListTypeRegistrationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListTypeRegistrationsRequest` | `actionListTypeRegistrationsRequestSchema` | `src/models/action-list-type-registrations-request.ts` |

### listTypeVersions

- **Signature**: `listTypeVersions(request: Operations.ListTypeVersionsRequest, options?: RequestOptions): ApiPromise<undefined, Operations.ListTypeVersionsError>`
- **Wire**: `POST /?Action=ListTypeVersions`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.ListTypeVersionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListTypeVersionsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListTypeVersionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListTypeVersionsRequest` | `actionListTypeVersionsRequestSchema` | `src/models/action-list-type-versions-request.ts` |

### publishType

- **Signature**: `publishType(request: Operations.PublishTypeRequest, options?: RequestOptions): ApiPromise<undefined, Operations.PublishTypeError>`
- **Wire**: `POST /?Action=PublishType`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.PublishTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PublishTypeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionPublishTypeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionPublishTypeRequest` | `actionPublishTypeRequestSchema` | `src/models/action-publish-type-request.ts` |

### recordHandlerProgress

- **Signature**: `recordHandlerProgress(request: Operations.RecordHandlerProgressRequest, options?: RequestOptions): ApiPromise<undefined, Operations.RecordHandlerProgressError>`
- **Wire**: `POST /?Action=RecordHandlerProgress`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.RecordHandlerProgressError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RecordHandlerProgressRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRecordHandlerProgressRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRecordHandlerProgressRequest` | `actionRecordHandlerProgressRequestSchema` | `src/models/action-record-handler-progress-request.ts` |

### registerPublisher

- **Signature**: `registerPublisher(request: Operations.RegisterPublisherRequest, options?: RequestOptions): ApiPromise<undefined, Operations.RegisterPublisherError>`
- **Wire**: `POST /?Action=RegisterPublisher`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.RegisterPublisherError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RegisterPublisherRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRegisterPublisherRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRegisterPublisherRequest` | `actionRegisterPublisherRequestSchema` | `src/models/action-register-publisher-request.ts` |

### rollbackStack

- **Signature**: `rollbackStack(request: Operations.RollbackStackRequest, options?: RequestOptions): ApiPromise<undefined, Operations.RollbackStackError>`
- **Wire**: `POST /?Action=RollbackStack`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.RollbackStackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RollbackStackRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRollbackStackRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRollbackStackRequest` | `actionRollbackStackRequestSchema` | `src/models/action-rollback-stack-request.ts` |

### setStackPolicy

- **Signature**: `setStackPolicy(request: Operations.SetStackPolicyRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=SetStackPolicy`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.SetStackPolicyRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSetStackPolicyRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSetStackPolicyRequest` | `actionSetStackPolicyRequestSchema` | `src/models/action-set-stack-policy-request.ts` |

### setTypeConfiguration

- **Signature**: `setTypeConfiguration(request: Operations.SetTypeConfigurationRequest, options?: RequestOptions): ApiPromise<undefined, Operations.SetTypeConfigurationError>`
- **Wire**: `POST /?Action=SetTypeConfiguration`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.SetTypeConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetTypeConfigurationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSetTypeConfigurationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSetTypeConfigurationRequest` | `actionSetTypeConfigurationRequestSchema` | `src/models/action-set-type-configuration-request.ts` |

### setTypeDefaultVersion

- **Signature**: `setTypeDefaultVersion(request: Operations.SetTypeDefaultVersionRequest, options?: RequestOptions): ApiPromise<undefined, Operations.SetTypeDefaultVersionError>`
- **Wire**: `POST /?Action=SetTypeDefaultVersion`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Operations.SetTypeDefaultVersionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SetTypeDefaultVersionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSetTypeDefaultVersionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSetTypeDefaultVersionRequest` | `actionSetTypeDefaultVersionRequestSchema` | `src/models/action-set-type-default-version-request.ts` |

### signalResource

- **Signature**: `signalResource(request: Operations.SignalResourceRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=SignalResource`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.SignalResourceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionSignalResourceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionSignalResourceRequest` | `actionSignalResourceRequestSchema` | `src/models/action-signal-resource-request.ts` |

### updateTerminationProtection

- **Signature**: `updateTerminationProtection(request: Operations.UpdateTerminationProtectionRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=UpdateTerminationProtection`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Operations.UpdateTerminationProtectionRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateTerminationProtectionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateTerminationProtectionRequest` | `actionUpdateTerminationProtectionRequestSchema` | `src/models/action-update-termination-protection-request.ts` |

