import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDescribeStackSetOperationRequestSchema,
  type ActionDescribeStackSetOperationRequest,
} from "../models/action-describe-stack-set-operation-request.js";
import {
  actionListStackSetOperationsRequestSchema,
  type ActionListStackSetOperationsRequest,
} from "../models/action-list-stack-set-operations-request.js";
import {
  actionStopStackSetOperationRequestSchema,
  type ActionStopStackSetOperationRequest,
} from "../models/action-stop-stack-set-operation-request.js";
import type { Servers } from "../servers.js";

export class StackSetOperationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Stack Set Operation
   *
   * @remarks
   * Returns the description of the specified StackSet operation. This API provides strongly
   * consistent reads meaning it will always return the most up-to-date data.
   *
   * @returns Success
   *
   * @throws {@link StackSetOperationApi.DescribeStackSetOperationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeStackSetOperation(
    request: StackSetOperationApi.DescribeStackSetOperationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StackSetOperationApi.DescribeStackSetOperationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeStackSetOperation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeStackSetOperationRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: StackSetOperationApi.DescribeStackSetOperationError,
      },
      options,
    );
  }

  /**
   * List Stack Set Operations
   *
   * @remarks
   * Returns summary information about operations performed on a StackSet. This API provides
   * eventually consistent reads meaning it may take some time but will eventually return the most
   * up-to-date data.
   *
   * @returns Success
   *
   * @throws {@link StackSetOperationApi.ListStackSetOperationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listStackSetOperations(
    request: StackSetOperationApi.ListStackSetOperationsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StackSetOperationApi.ListStackSetOperationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListStackSetOperations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListStackSetOperationsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: StackSetOperationApi.ListStackSetOperationsError,
      },
      options,
    );
  }

  /**
   * Stop Stack Set Operation
   *
   * @remarks
   * Stops an in-progress operation on a StackSet and its associated stack instances. StackSets will
   * cancel all the unstarted stack instance deployments and wait for those are in-progress to
   * complete.
   *
   * @returns Success
   *
   * @throws {@link StackSetOperationApi.StopStackSetOperationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopStackSetOperation(
    request: StackSetOperationApi.StopStackSetOperationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StackSetOperationApi.StopStackSetOperationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=StopStackSetOperation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionStopStackSetOperationRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: StackSetOperationApi.StopStackSetOperationError,
      },
      options,
    );
  }
}

export namespace StackSetOperationApi {
  export type DescribeStackSetOperationRequest = {
    body2: ActionDescribeStackSetOperationRequest;
  };

  export class DescribeStackSetOperationError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeStackSetOperationError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListStackSetOperationsRequest = {
    body2: ActionListStackSetOperationsRequest;
  };

  export class ListStackSetOperationsError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListStackSetOperationsError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type StopStackSetOperationRequest = {
    body2: ActionStopStackSetOperationRequest;
  };

  export class StopStackSetOperationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StopStackSetOperationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
