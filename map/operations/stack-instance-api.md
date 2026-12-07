<!-- Generated file — do not edit; regenerated with the SDK. -->

# StackInstanceApi — operations

Accessor: `client.stackInstanceApi` · Source: `src/resources/stack-instance-api.ts` · 5 operations · Request and error types: namespace `StackInstanceApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudformation`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createStackInstances

- **Signature**: `createStackInstances(request: StackInstanceApi.CreateStackInstancesRequest, options?: RequestOptions): ApiPromise<undefined, StackInstanceApi.CreateStackInstancesError>`
- **Wire**: `POST /?Action=CreateStackInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `StackInstanceApi.CreateStackInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StackInstanceApi.CreateStackInstancesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateStackInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateStackInstancesRequest` | `actionCreateStackInstancesRequestSchema` | `src/models/action-create-stack-instances-request.ts` |

### deleteStackInstances

- **Signature**: `deleteStackInstances(request: StackInstanceApi.DeleteStackInstancesRequest, options?: RequestOptions): ApiPromise<undefined, StackInstanceApi.DeleteStackInstancesError>`
- **Wire**: `POST /?Action=DeleteStackInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `StackInstanceApi.DeleteStackInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StackInstanceApi.DeleteStackInstancesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteStackInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteStackInstancesRequest` | `actionDeleteStackInstancesRequestSchema` | `src/models/action-delete-stack-instances-request.ts` |

### describeStackInstance

- **Signature**: `describeStackInstance(request: StackInstanceApi.DescribeStackInstanceRequest, options?: RequestOptions): ApiPromise<undefined, StackInstanceApi.DescribeStackInstanceError>`
- **Wire**: `POST /?Action=DescribeStackInstance`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `StackInstanceApi.DescribeStackInstanceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StackInstanceApi.DescribeStackInstanceRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeStackInstanceRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeStackInstanceRequest` | `actionDescribeStackInstanceRequestSchema` | `src/models/action-describe-stack-instance-request.ts` |

### listStackInstances

- **Signature**: `listStackInstances(request: StackInstanceApi.ListStackInstancesRequest, options?: RequestOptions): ApiPromise<undefined, StackInstanceApi.ListStackInstancesError>`
- **Wire**: `POST /?Action=ListStackInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `StackInstanceApi.ListStackInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StackInstanceApi.ListStackInstancesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListStackInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListStackInstancesRequest` | `actionListStackInstancesRequestSchema` | `src/models/action-list-stack-instances-request.ts` |

### updateStackInstances

- **Signature**: `updateStackInstances(request: StackInstanceApi.UpdateStackInstancesRequest, options?: RequestOptions): ApiPromise<undefined, StackInstanceApi.UpdateStackInstancesError>`
- **Wire**: `POST /?Action=UpdateStackInstances`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `StackInstanceApi.UpdateStackInstancesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StackInstanceApi.UpdateStackInstancesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateStackInstancesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateStackInstancesRequest` | `actionUpdateStackInstancesRequestSchema` | `src/models/action-update-stack-instances-request.ts` |

