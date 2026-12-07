<!-- Generated file — do not edit; regenerated with the SDK. -->

# Stacks — operations

Accessor: `client.stacks` · Source: `src/resources/stacks.ts` · 6 operations · Request and error types: namespace `Stacks`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudformation`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createStack

- **Signature**: `createStack(request: Stacks.CreateStackRequest, options?: RequestOptions): ApiPromise<undefined, Stacks.CreateStackError>`
- **Wire**: `POST /?Action=CreateStack`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Stacks.CreateStackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Stacks.CreateStackRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateStackRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateStackRequest` | `actionCreateStackRequestSchema` | `src/models/action-create-stack-request.ts` |

### deleteStack

- **Signature**: `deleteStack(request: Stacks.DeleteStackRequest, options?: RequestOptions): ApiPromise<undefined, Stacks.DeleteStackError>`
- **Wire**: `POST /?Action=DeleteStack`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Stacks.DeleteStackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Stacks.DeleteStackRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteStackRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteStackRequest` | `actionDeleteStackRequestSchema` | `src/models/action-delete-stack-request.ts` |

### describeStacks

- **Signature**: `describeStacks(request: Stacks.DescribeStacksRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeStacks`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Stacks.DescribeStacksRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeStacksRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeStacksRequest` | `actionDescribeStacksRequestSchema` | `src/models/action-describe-stacks-request.ts` |

### importStacksToStackSet

- **Signature**: `importStacksToStackSet(request: Stacks.ImportStacksToStackSetRequest, options?: RequestOptions): ApiPromise<undefined, Stacks.ImportStacksToStackSetError>`
- **Wire**: `POST /?Action=ImportStacksToStackSet`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Stacks.ImportStacksToStackSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error409"` [409] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Stacks.ImportStacksToStackSetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionImportStacksToStackSetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionImportStacksToStackSetRequest` | `actionImportStacksToStackSetRequestSchema` | `src/models/action-import-stacks-to-stack-set-request.ts` |

### listStacks

- **Signature**: `listStacks(request: Stacks.ListStacksRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ListStacks`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Stacks.ListStacksRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListStacksRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListStacksRequest` | `actionListStacksRequestSchema` | `src/models/action-list-stacks-request.ts` |

### updateStack

- **Signature**: `updateStack(request: Stacks.UpdateStackRequest, options?: RequestOptions): ApiPromise<undefined, Stacks.UpdateStackError>`
- **Wire**: `POST /?Action=UpdateStack`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Stacks.UpdateStackError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Stacks.UpdateStackRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateStackRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateStackRequest` | `actionUpdateStackRequestSchema` | `src/models/action-update-stack-request.ts` |

