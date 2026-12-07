<!-- Generated file — do not edit; regenerated with the SDK. -->

# ResourceScan — operations

Accessor: `client.resourceScan` · Source: `src/resources/resource-scan.ts` · 3 operations · Request and error types: namespace `ResourceScan`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-cloudformation`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeResourceScan

- **Signature**: `describeResourceScan(request: ResourceScan.DescribeResourceScanRequest, options?: RequestOptions): ApiPromise<undefined, ResourceScan.DescribeResourceScanError>`
- **Wire**: `POST /?Action=DescribeResourceScan`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `ResourceScan.DescribeResourceScanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourceScan.DescribeResourceScanRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionDescribeResourceScanRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionDescribeResourceScanRequest` | `actionDescribeResourceScanRequestSchema` | `src/models/action-describe-resource-scan-request.ts` |

### listResourceScans

- **Signature**: `listResourceScans(request: ResourceScan.ListResourceScansRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `POST /?Action=ListResourceScans`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `ResourceScan.ListResourceScansRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionListResourceScansRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionListResourceScansRequest` | `actionListResourceScansRequestSchema` | `src/models/action-list-resource-scans-request.ts` |

### startResourceScan

- **Signature**: `startResourceScan(request: ResourceScan.StartResourceScanRequest, options?: RequestOptions): ApiPromise<undefined, ResourceScan.StartResourceScanError>`
- **Wire**: `POST /?Action=StartResourceScan`
- **Auth**: `sigv4`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonCloudformationError` with `kind: "api"`, an instance of `ResourceScan.StartResourceScanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ResourceScan.StartResourceScanRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `body2` | `form` | `body` | `ActionStartResourceScanRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ActionStartResourceScanRequest` | `actionStartResourceScanRequestSchema` | `src/models/action-start-resource-scan-request.ts` |

