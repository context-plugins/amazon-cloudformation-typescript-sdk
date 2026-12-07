<!-- Generated file — do not edit; regenerated with the SDK. -->

# Templates — operations

Accessor: `client.templates` · Source: `src/resources/templates.ts` · 3 operations · Request and error types: namespace `Templates`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudformation`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getTemplate

- **Signature**: `getTemplate(request: Templates.GetTemplateRequest, options?: RequestOptions): ApiPromise<undefined, Templates.GetTemplateError>`
- **Wire**: `POST /?Action=GetTemplate`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Templates.GetTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Templates.GetTemplateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetTemplateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetTemplateRequest` | `actionGetTemplateRequestSchema` | `src/models/action-get-template-request.ts` |

### getTemplateSummary2

- **Signature**: `getTemplateSummary2(request: Templates.GetTemplateSummary2Request, options?: RequestOptions): ApiPromise<undefined, Templates.GetTemplateSummary2Error>`
- **Wire**: `POST /?Action=GetTemplateSummary`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `Templates.GetTemplateSummary2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error404"` [404] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Templates.GetTemplateSummary2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionGetTemplateSummaryRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionGetTemplateSummaryRequest` | `actionGetTemplateSummaryRequestSchema` | `src/models/action-get-template-summary-request.ts` |

### validateTemplate

- **Signature**: `validateTemplate(request: Templates.ValidateTemplateRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ValidateTemplate`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Templates.ValidateTemplateRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionValidateTemplateRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionValidateTemplateRequest` | `actionValidateTemplateRequestSchema` | `src/models/action-validate-template-request.ts` |

