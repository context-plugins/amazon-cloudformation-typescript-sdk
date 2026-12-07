<!-- Generated file — do not edit; regenerated with the SDK. -->

# Resources — operations

Accessor: `client.resources` · Source: `src/resources/resources.ts` · 2 operations · Request types: namespace `Resources`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudformation`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeStackResources

- **Signature**: `describeStackResources(request: Resources.DescribeStackResourcesRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=DescribeStackResources`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Resources.DescribeStackResourcesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeStackResourcesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeStackResourcesRequest` | `actionDescribeStackResourcesRequestSchema` | `src/models/action-describe-stack-resources-request.ts` |

### listStackResources

- **Signature**: `listStackResources(request: Resources.ListStackResourcesRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ListStackResources`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Resources.ListStackResourcesRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListStackResourcesRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListStackResourcesRequest` | `actionListStackResourcesRequestSchema` | `src/models/action-list-stack-resources-request.ts` |

