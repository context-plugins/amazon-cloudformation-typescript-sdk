<!-- Generated file — do not edit; regenerated with the SDK. -->

# StackRefactor — operations

Accessor: `client.stackRefactor` · Source: `src/resources/stack-refactor.ts` · 4 operations · Request and error types: namespace `StackRefactor`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudformation`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createStackRefactor

- **Signature**: `createStackRefactor(request: StackRefactor.CreateStackRefactorRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=CreateStackRefactor`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `StackRefactor.CreateStackRefactorRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateStackRefactorRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateStackRefactorRequest` | `actionCreateStackRefactorRequestSchema` | `src/models/action-create-stack-refactor-request.ts` |

### describeStackRefactor

- **Signature**: `describeStackRefactor(request: StackRefactor.DescribeStackRefactorRequest, options?: RequestOptions): ApiPromise<undefined, StackRefactor.DescribeStackRefactorError>`
- **Wire**: `POST /?Action=DescribeStackRefactor`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `StackRefactor.DescribeStackRefactorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `StackRefactor.DescribeStackRefactorRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeStackRefactorRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeStackRefactorRequest` | `actionDescribeStackRefactorRequestSchema` | `src/models/action-describe-stack-refactor-request.ts` |

### executeStackRefactor

- **Signature**: `executeStackRefactor(request: StackRefactor.ExecuteStackRefactorRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ExecuteStackRefactor`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `StackRefactor.ExecuteStackRefactorRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionExecuteStackRefactorRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionExecuteStackRefactorRequest` | `actionExecuteStackRefactorRequestSchema` | `src/models/action-execute-stack-refactor-request.ts` |

### listStackRefactors

- **Signature**: `listStackRefactors(request: StackRefactor.ListStackRefactorsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ListStackRefactors`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `StackRefactor.ListStackRefactorsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListStackRefactorsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListStackRefactorsRequest` | `actionListStackRefactorsRequestSchema` | `src/models/action-list-stack-refactors-request.ts` |

