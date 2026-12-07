import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDescribeResourceScanRequestSchema,
  type ActionDescribeResourceScanRequest,
} from "../models/action-describe-resource-scan-request.js";
import {
  actionListResourceScansRequestSchema,
  type ActionListResourceScansRequest,
} from "../models/action-list-resource-scans-request.js";
import {
  actionStartResourceScanRequestSchema,
  type ActionStartResourceScanRequest,
} from "../models/action-start-resource-scan-request.js";
import type { Servers } from "../servers.js";

export class ResourceScan {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Resource Scan
   *
   * @remarks
   * Describes details of a resource scan.
   *
   * @returns Success
   *
   * @throws {@link ResourceScan.DescribeResourceScanError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeResourceScan(
    request: ResourceScan.DescribeResourceScanRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ResourceScan.DescribeResourceScanError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeResourceScan"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeResourceScanRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ResourceScan.DescribeResourceScanError,
      },
      options,
    );
  }

  /**
   * List Resource Scans
   *
   * @remarks
   * List the resource scans from newest to oldest. By default it will return up to 10 resource
   * scans.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listResourceScans(
    request: ResourceScan.ListResourceScansRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListResourceScans"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListResourceScansRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Start Resource Scan
   *
   * @remarks
   * Starts a scan of the resources in this account in this Region. You can the status of a scan
   * using the ListResourceScans API action.
   *
   * @returns Success
   *
   * @throws {@link ResourceScan.StartResourceScanError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startResourceScan(
    request: ResourceScan.StartResourceScanRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ResourceScan.StartResourceScanError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=StartResourceScan"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionStartResourceScanRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ResourceScan.StartResourceScanError,
      },
      options,
    );
  }
}

export namespace ResourceScan {
  export type DescribeResourceScanRequest = {
    body2: ActionDescribeResourceScanRequest;
  };

  export class DescribeResourceScanError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeResourceScanError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListResourceScansRequest = {
    body2: ActionListResourceScansRequest;
  };

  export type StartResourceScanRequest = {
    body2: ActionStartResourceScanRequest;
  };

  export class StartResourceScanError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartResourceScanError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
