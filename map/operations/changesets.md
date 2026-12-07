<!-- Generated file — do not edit; regenerated with the SDK. -->

# Changesets — operations

Accessor: `client.changesets` · Source: `src/resources/changesets.ts` · 5 operations · Request and error types: namespace `Changesets`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudformation`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createChangeSet

- **Signature**: `createChangeSet(request: Changesets.CreateChangeSetRequest, options?: RequestOptions): ApiPromise<undefined, Changesets.CreateChangeSetError>`
- **Wire**: `POST /?Action=CreateChangeSet`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Changesets.CreateChangeSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Changesets.CreateChangeSetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateChangeSetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateChangeSetRequest` | `actionCreateChangeSetRequestSchema` | `src/models/action-create-change-set-request.ts` |

### deleteChangeSet

- **Signature**: `deleteChangeSet(request: Changesets.DeleteChangeSetRequest, options?: RequestOptions): ApiPromise<undefined, Changesets.DeleteChangeSetError>`
- **Wire**: `POST /?Action=DeleteChangeSet`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Changesets.DeleteChangeSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Changesets.DeleteChangeSetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteChangeSetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteChangeSetRequest` | `actionDeleteChangeSetRequestSchema` | `src/models/action-delete-change-set-request.ts` |

### describeChangeSet

- **Signature**: `describeChangeSet(request: Changesets.DescribeChangeSetRequest, options?: RequestOptions): ApiPromise<undefined, Changesets.DescribeChangeSetError>`
- **Wire**: `POST /?Action=DescribeChangeSet`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Changesets.DescribeChangeSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Changesets.DescribeChangeSetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeChangeSetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeChangeSetRequest` | `actionDescribeChangeSetRequestSchema` | `src/models/action-describe-change-set-request.ts` |

### executeChangeSet

- **Signature**: `executeChangeSet(request: Changesets.ExecuteChangeSetRequest, options?: RequestOptions): ApiPromise<undefined, Changesets.ExecuteChangeSetError>`
- **Wire**: `POST /?Action=ExecuteChangeSet`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Changesets.ExecuteChangeSetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Changesets.ExecuteChangeSetRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionExecuteChangeSetRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionExecuteChangeSetRequest` | `actionExecuteChangeSetRequestSchema` | `src/models/action-execute-change-set-request.ts` |

### listChangeSets

- **Signature**: `listChangeSets(request: Changesets.ListChangeSetsRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ListChangeSets`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Changesets.ListChangeSetsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListChangeSetsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListChangeSetsRequest` | `actionListChangeSetsRequestSchema` | `src/models/action-list-change-sets-request.ts` |

