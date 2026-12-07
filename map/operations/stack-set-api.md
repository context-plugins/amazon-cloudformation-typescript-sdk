<!-- Generated file — do not edit; regenerated with the SDK. -->

# StackSetApi — operations

Accessor: `client.stackSetApi` · Source: `src/resources/stack-set-api.ts` · 5 operations · Request and error types: namespace `StackSetApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudformation`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createStackSet

- **Signature**: `createStackSet(request: StackSetApi.CreateStackSetRequest, options?: RequestOptions): ApiPromise<undefined, StackSetApi.CreateStackSetError>`
- **Wire**: `POST /?Action=CreateStackSet`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `StackSetApi.CreateStackSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StackSetApi.CreateStackSetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateStackSetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateStackSetRequest` | `actionCreateStackSetRequestSchema` | `src/models/action-create-stack-set-request.ts` |

### deleteStackSet

- **Signature**: `deleteStackSet(request: StackSetApi.DeleteStackSetRequest, options?: RequestOptions): ApiPromise<undefined, StackSetApi.DeleteStackSetError>`
- **Wire**: `POST /?Action=DeleteStackSet`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `StackSetApi.DeleteStackSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error409"` [409] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StackSetApi.DeleteStackSetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteStackSetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteStackSetRequest` | `actionDeleteStackSetRequestSchema` | `src/models/action-delete-stack-set-request.ts` |

### describeStackSet

- **Signature**: `describeStackSet(request: StackSetApi.DescribeStackSetRequest, options?: RequestOptions): ApiPromise<undefined, StackSetApi.DescribeStackSetError>`
- **Wire**: `POST /?Action=DescribeStackSet`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `StackSetApi.DescribeStackSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StackSetApi.DescribeStackSetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeStackSetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeStackSetRequest` | `actionDescribeStackSetRequestSchema` | `src/models/action-describe-stack-set-request.ts` |

### listStackSets

- **Signature**: `listStackSets(request: StackSetApi.ListStackSetsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ListStackSets`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `StackSetApi.ListStackSetsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListStackSetsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListStackSetsRequest` | `actionListStackSetsRequestSchema` | `src/models/action-list-stack-sets-request.ts` |

### updateStackSet

- **Signature**: `updateStackSet(request: StackSetApi.UpdateStackSetRequest, options?: RequestOptions): ApiPromise<undefined, StackSetApi.UpdateStackSetError>`
- **Wire**: `POST /?Action=UpdateStackSet`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `StackSetApi.UpdateStackSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StackSetApi.UpdateStackSetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateStackSetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateStackSetRequest` | `actionUpdateStackSetRequestSchema` | `src/models/action-update-stack-set-request.ts` |

