import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateStackRefactorRequestSchema,
  type ActionCreateStackRefactorRequest,
} from "../models/action-create-stack-refactor-request.js";
import {
  actionDescribeStackRefactorRequestSchema,
  type ActionDescribeStackRefactorRequest,
} from "../models/action-describe-stack-refactor-request.js";
import {
  actionExecuteStackRefactorRequestSchema,
  type ActionExecuteStackRefactorRequest,
} from "../models/action-execute-stack-refactor-request.js";
import {
  actionListStackRefactorsRequestSchema,
  type ActionListStackRefactorsRequest,
} from "../models/action-list-stack-refactors-request.js";
import type { Servers } from "../servers.js";

export class StackRefactor {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Stack Refactor
   *
   * @remarks
   * Creates a refactor across multiple stacks, with the list of stacks and resources that are
   * affected.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createStackRefactor(
    request: StackRefactor.CreateStackRefactorRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateStackRefactor"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateStackRefactorRequestSchema }],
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
   * Describe Stack Refactor
   *
   * @remarks
   * Describes the stack refactor status.
   *
   * @returns Success
   *
   * @throws {@link StackRefactor.DescribeStackRefactorError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeStackRefactor(
    request: StackRefactor.DescribeStackRefactorRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StackRefactor.DescribeStackRefactorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeStackRefactor"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeStackRefactorRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: StackRefactor.DescribeStackRefactorError,
      },
      options,
    );
  }

  /**
   * Execute Stack Refactor
   *
   * @remarks
   * Executes the stack refactor operation.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  executeStackRefactor(
    request: StackRefactor.ExecuteStackRefactorRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ExecuteStackRefactor"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionExecuteStackRefactorRequestSchema }],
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
   * List Stack Refactors
   *
   * @remarks
   * Lists all account stack refactor operations and their statuses.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listStackRefactors(
    request: StackRefactor.ListStackRefactorsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListStackRefactors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListStackRefactorsRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }
}

export namespace StackRefactor {
  export type CreateStackRefactorRequest = {
    body2: ActionCreateStackRefactorRequest;
  };

  export type DescribeStackRefactorRequest = {
    body2: ActionDescribeStackRefactorRequest;
  };

  export class DescribeStackRefactorError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeStackRefactorError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ExecuteStackRefactorRequest = {
    body2: ActionExecuteStackRefactorRequest;
  };

  export type ListStackRefactorsRequest = {
    body2: ActionListStackRefactorsRequest;
  };
}
