<!-- Generated file — do not edit; regenerated with the SDK. -->

# GeneratedTemplate — operations

Accessor: `client.generatedTemplate` · Source: `src/resources/generated-template.ts` · 6 operations · Request and error types: namespace `GeneratedTemplate`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudformation`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createGeneratedTemplate

- **Signature**: `createGeneratedTemplate(request: GeneratedTemplate.CreateGeneratedTemplateRequest, options?: RequestOptions): ApiPromise<undefined, GeneratedTemplate.CreateGeneratedTemplateError>`
- **Wire**: `POST /?Action=CreateGeneratedTemplate`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `GeneratedTemplate.CreateGeneratedTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error429"` [429] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GeneratedTemplate.CreateGeneratedTemplateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionCreateGeneratedTemplateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionCreateGeneratedTemplateRequest` | `actionCreateGeneratedTemplateRequestSchema` | `src/models/action-create-generated-template-request.ts` |

### deleteGeneratedTemplate

- **Signature**: `deleteGeneratedTemplate(request: GeneratedTemplate.DeleteGeneratedTemplateRequest, options?: RequestOptions): ApiPromise<undefined, GeneratedTemplate.DeleteGeneratedTemplateError>`
- **Wire**: `POST /?Action=DeleteGeneratedTemplate`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `GeneratedTemplate.DeleteGeneratedTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error429"` [429] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GeneratedTemplate.DeleteGeneratedTemplateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDeleteGeneratedTemplateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDeleteGeneratedTemplateRequest` | `actionDeleteGeneratedTemplateRequestSchema` | `src/models/action-delete-generated-template-request.ts` |

### describeGeneratedTemplate

- **Signature**: `describeGeneratedTemplate(request: GeneratedTemplate.DescribeGeneratedTemplateRequest, options?: RequestOptions): ApiPromise<undefined, GeneratedTemplate.DescribeGeneratedTemplateError>`
- **Wire**: `POST /?Action=DescribeGeneratedTemplate`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `GeneratedTemplate.DescribeGeneratedTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GeneratedTemplate.DescribeGeneratedTemplateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeGeneratedTemplateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeGeneratedTemplateRequest` | `actionDescribeGeneratedTemplateRequestSchema` | `src/models/action-describe-generated-template-request.ts` |

### getGeneratedTemplate

- **Signature**: `getGeneratedTemplate(request: GeneratedTemplate.GetGeneratedTemplateRequest, options?: RequestOptions): ApiPromise<undefined, GeneratedTemplate.GetGeneratedTemplateError>`
- **Wire**: `POST /?Action=GetGeneratedTemplate`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `GeneratedTemplate.GetGeneratedTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GeneratedTemplate.GetGeneratedTemplateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetGeneratedTemplateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetGeneratedTemplateRequest` | `actionGetGeneratedTemplateRequestSchema` | `src/models/action-get-generated-template-request.ts` |

### listGeneratedTemplates

- **Signature**: `listGeneratedTemplates(request: GeneratedTemplate.ListGeneratedTemplatesRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ListGeneratedTemplates`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `GeneratedTemplate.ListGeneratedTemplatesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListGeneratedTemplatesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListGeneratedTemplatesRequest` | `actionListGeneratedTemplatesRequestSchema` | `src/models/action-list-generated-templates-request.ts` |

### updateGeneratedTemplate

- **Signature**: `updateGeneratedTemplate(request: GeneratedTemplate.UpdateGeneratedTemplateRequest, options?: RequestOptions): ApiPromise<undefined, GeneratedTemplate.UpdateGeneratedTemplateError>`
- **Wire**: `POST /?Action=UpdateGeneratedTemplate`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `GeneratedTemplate.UpdateGeneratedTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `GeneratedTemplate.UpdateGeneratedTemplateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionUpdateGeneratedTemplateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionUpdateGeneratedTemplateRequest` | `actionUpdateGeneratedTemplateRequestSchema` | `src/models/action-update-generated-template-request.ts` |

