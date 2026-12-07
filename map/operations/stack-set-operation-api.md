<!-- Generated file — do not edit; regenerated with the SDK. -->

# StackSetOperationApi — operations

Accessor: `client.stackSetOperationApi` · Source: `src/resources/stack-set-operation-api.ts` · 3 operations · Request and error types: namespace `StackSetOperationApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudformation`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeStackSetOperation

- **Signature**: `describeStackSetOperation(request: StackSetOperationApi.DescribeStackSetOperationRequest, options?: RequestOptions): ApiPromise<undefined, StackSetOperationApi.DescribeStackSetOperationError>`
- **Wire**: `POST /?Action=DescribeStackSetOperation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `StackSetOperationApi.DescribeStackSetOperationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StackSetOperationApi.DescribeStackSetOperationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeStackSetOperationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeStackSetOperationRequest` | `actionDescribeStackSetOperationRequestSchema` | `src/models/action-describe-stack-set-operation-request.ts` |

### listStackSetOperations

- **Signature**: `listStackSetOperations(request: StackSetOperationApi.ListStackSetOperationsRequest, options?: RequestOptions): ApiPromise<undefined, StackSetOperationApi.ListStackSetOperationsError>`
- **Wire**: `POST /?Action=ListStackSetOperations`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `StackSetOperationApi.ListStackSetOperationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StackSetOperationApi.ListStackSetOperationsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListStackSetOperationsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListStackSetOperationsRequest` | `actionListStackSetOperationsRequestSchema` | `src/models/action-list-stack-set-operations-request.ts` |

### stopStackSetOperation

- **Signature**: `stopStackSetOperation(request: StackSetOperationApi.StopStackSetOperationRequest, options?: RequestOptions): ApiPromise<undefined, StackSetOperationApi.StopStackSetOperationError>`
- **Wire**: `POST /?Action=StopStackSetOperation`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `StackSetOperationApi.StopStackSetOperationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StackSetOperationApi.StopStackSetOperationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionStopStackSetOperationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionStopStackSetOperationRequest` | `actionStopStackSetOperationRequestSchema` | `src/models/action-stop-stack-set-operation-request.ts` |

