import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateStackSetRequestSchema,
  type ActionCreateStackSetRequest,
} from "../models/action-create-stack-set-request.js";
import {
  actionDeleteStackSetRequestSchema,
  type ActionDeleteStackSetRequest,
} from "../models/action-delete-stack-set-request.js";
import {
  actionDescribeStackSetRequestSchema,
  type ActionDescribeStackSetRequest,
} from "../models/action-describe-stack-set-request.js";
import {
  actionListStackSetsRequestSchema,
  type ActionListStackSetsRequest,
} from "../models/action-list-stack-sets-request.js";
import {
  actionUpdateStackSetRequestSchema,
  type ActionUpdateStackSetRequest,
} from "../models/action-update-stack-set-request.js";
import type { Servers } from "../servers.js";

export class StackSetApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Stack Set
   *
   * @remarks
   * Creates a StackSet.
   *
   * @returns Success
   *
   * @throws {@link StackSetApi.CreateStackSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createStackSet(
    request: StackSetApi.CreateStackSetRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StackSetApi.CreateStackSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateStackSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateStackSetRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: StackSetApi.CreateStackSetError,
      },
      options,
    );
  }

  /**
   * Delete Stack Set
   *
   * @remarks
   * Deletes a StackSet. Before you can delete a StackSet, all its member stack instances must be
   * deleted. For more information about how to complete this, see DeleteStackInstances.
   *
   * @returns Success
   *
   * @throws {@link StackSetApi.DeleteStackSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteStackSet(
    request: StackSetApi.DeleteStackSetRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StackSetApi.DeleteStackSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteStackSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteStackSetRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: StackSetApi.DeleteStackSetError,
      },
      options,
    );
  }

  /**
   * Describe Stack Set
   *
   * @remarks
   * Returns the description of the specified StackSet. This API provides strongly consistent reads
   * meaning it will always return the most up-to-date data.
   *
   * @returns Success
   *
   * @throws {@link StackSetApi.DescribeStackSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeStackSet(
    request: StackSetApi.DescribeStackSetRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StackSetApi.DescribeStackSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeStackSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeStackSetRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: StackSetApi.DescribeStackSetError,
      },
      options,
    );
  }

  /**
   * List Stack Sets
   *
   * @remarks
   * Returns summary information about StackSets that are associated with the user. This API
   * provides strongly consistent reads meaning it will always return the most up-to-date data.
   * [Self-managed permissions] If you set the CallAs parameter to SELF while signed in to your
   * Amazon Web Services account, ListStackSets returns all self-managed StackSets in your Amazon
   * Web Services account. [Service-managed permissions] If you set the CallAs parameter to SELF
   * while signed in to the organization's management account, ListStackSets returns all StackSets
   * in the management account. [Service-managed permissions] If you set the CallAs parameter to
   * DELEGATED_ADMIN while signed in to your member account, ListStackSets returns all StackSets
   * with service-managed permissions in the management account.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listStackSets(
    request: StackSetApi.ListStackSetsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListStackSets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListStackSetsRequestSchema }],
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
   * Update Stack Set
   *
   * @remarks
   * Updates the StackSet and associated stack instances in the specified accounts and Amazon Web
   * Services Regions. Even if the StackSet operation created by updating the StackSet fails
   * (completely or partially, below or above a specified failure tolerance), the StackSet is
   * updated with your changes. Subsequent CreateStackInstances calls on the specified StackSet use
   * the updated StackSet. The maximum number of organizational unit (OUs) supported by a
   * UpdateStackSet operation is 50. If you need more than 50, consider the following options: Batch
   * processing: If you don't want to expose your OU hierarchy, split up the operations into
   * multiple calls with less than 50 OUs each. Parent OU strategy: If you don't mind exposing the
   * OU hierarchy, target a parent OU that contains all desired child OUs.
   *
   * @returns Success
   *
   * @throws {@link StackSetApi.UpdateStackSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateStackSet(
    request: StackSetApi.UpdateStackSetRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StackSetApi.UpdateStackSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateStackSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUpdateStackSetRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: StackSetApi.UpdateStackSetError,
      },
      options,
    );
  }
}

export namespace StackSetApi {
  export type CreateStackSetRequest = {
    body2: ActionCreateStackSetRequest;
  };

  export class CreateStackSetError extends ApiError {
    declare readonly payload: Declared<"error409", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateStackSetError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteStackSetRequest = {
    body2: ActionDeleteStackSetRequest;
  };

  export class DeleteStackSetError extends ApiError {
    declare readonly payload: Declared<"error409", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteStackSetError> = [
      { on: 409, kind: "error409", decode: { kind: "empty" } },
    ];
  }

  export type DescribeStackSetRequest = {
    body2: ActionDescribeStackSetRequest;
  };

  export class DescribeStackSetError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeStackSetError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListStackSetsRequest = {
    body2: ActionListStackSetsRequest;
  };

  export type UpdateStackSetRequest = {
    body2: ActionUpdateStackSetRequest;
  };

  export class UpdateStackSetError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateStackSetError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
