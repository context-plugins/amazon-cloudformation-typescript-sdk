<!-- Generated file — do not edit; regenerated with the SDK. -->

# TypeApi — operations

Accessor: `client.typeApi` · Source: `src/resources/type-api.ts` · 5 operations · Request and error types: namespace `TypeApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudformation`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deregisterType

- **Signature**: `deregisterType(request: TypeApi.DeregisterTypeRequest, options?: RequestOptions): ApiPromise<undefined, TypeApi.DeregisterTypeError>`
- **Wire**: `POST /?Action=DeregisterType`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `TypeApi.DeregisterTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TypeApi.DeregisterTypeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeregisterTypeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeregisterTypeRequest` | `actionDeregisterTypeRequestSchema` | `src/models/action-deregister-type-request.ts` |

### describeType

- **Signature**: `describeType(request: TypeApi.DescribeTypeRequest, options?: RequestOptions): ApiPromise<undefined, TypeApi.DescribeTypeError>`
- **Wire**: `POST /?Action=DescribeType`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `TypeApi.DescribeTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TypeApi.DescribeTypeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeTypeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeTypeRequest` | `actionDescribeTypeRequestSchema` | `src/models/action-describe-type-request.ts` |

### listTypes

- **Signature**: `listTypes(request: TypeApi.ListTypesRequest, options?: RequestOptions): ApiPromise<undefined, TypeApi.ListTypesError>`
- **Wire**: `POST /?Action=ListTypes`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `TypeApi.ListTypesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TypeApi.ListTypesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListTypesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListTypesRequest` | `actionListTypesRequestSchema` | `src/models/action-list-types-request.ts` |

### registerType

- **Signature**: `registerType(request: TypeApi.RegisterTypeRequest, options?: RequestOptions): ApiPromise<undefined, TypeApi.RegisterTypeError>`
- **Wire**: `POST /?Action=RegisterType`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `TypeApi.RegisterTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TypeApi.RegisterTypeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionRegisterTypeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionRegisterTypeRequest` | `actionRegisterTypeRequestSchema` | `src/models/action-register-type-request.ts` |

### testType

- **Signature**: `testType(request: TypeApi.TestTypeRequest, options?: RequestOptions): ApiPromise<undefined, TypeApi.TestTypeError>`
- **Wire**: `POST /?Action=TestType`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `TypeApi.TestTypeError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `TypeApi.TestTypeRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionTestTypeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionTestTypeRequest` | `actionTestTypeRequestSchema` | `src/models/action-test-type-request.ts` |

