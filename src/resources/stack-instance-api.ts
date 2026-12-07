import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateStackInstancesRequestSchema,
  type ActionCreateStackInstancesRequest,
} from "../models/action-create-stack-instances-request.js";
import {
  actionDeleteStackInstancesRequestSchema,
  type ActionDeleteStackInstancesRequest,
} from "../models/action-delete-stack-instances-request.js";
import {
  actionDescribeStackInstanceRequestSchema,
  type ActionDescribeStackInstanceRequest,
} from "../models/action-describe-stack-instance-request.js";
import {
  actionListStackInstancesRequestSchema,
  type ActionListStackInstancesRequest,
} from "../models/action-list-stack-instances-request.js";
import {
  actionUpdateStackInstancesRequestSchema,
  type ActionUpdateStackInstancesRequest,
} from "../models/action-update-stack-instances-request.js";
import type { Servers } from "../servers.js";

export class StackInstanceApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Stack Instances
   *
   * @remarks
   * Creates stack instances for the specified accounts, within the specified Amazon Web Services
   * Regions. A stack instance refers to a stack in a specific account and Region. You must specify
   * at least one value for either Accounts or DeploymentTargets, and you must specify at least one
   * value for Regions. The maximum number of organizational unit (OUs) supported by a
   * CreateStackInstances operation is 50. If you need more than 50, consider the following options:
   * Batch processing: If you don't want to expose your OU hierarchy, split up the operations into
   * multiple calls with less than 50 OUs each. Parent OU strategy: If you don't mind exposing the
   * OU hierarchy, target a parent OU that contains all desired child OUs.
   *
   * @returns Success
   *
   * @throws {@link StackInstanceApi.CreateStackInstancesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createStackInstances(
    request: StackInstanceApi.CreateStackInstancesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StackInstanceApi.CreateStackInstancesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateStackInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateStackInstancesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: StackInstanceApi.CreateStackInstancesError,
      },
      options,
    );
  }

  /**
   * Delete Stack Instances
   *
   * @remarks
   * Deletes stack instances for the specified accounts, in the specified Amazon Web Services
   * Regions. The maximum number of organizational unit (OUs) supported by a DeleteStackInstances
   * operation is 50. If you need more than 50, consider the following options: Batch processing: If
   * you don't want to expose your OU hierarchy, split up the operations into multiple calls with
   * less than 50 OUs each. Parent OU strategy: If you don't mind exposing the OU hierarchy, target
   * a parent OU that contains all desired child OUs.
   *
   * @returns Success
   *
   * @throws {@link StackInstanceApi.DeleteStackInstancesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteStackInstances(
    request: StackInstanceApi.DeleteStackInstancesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StackInstanceApi.DeleteStackInstancesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteStackInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteStackInstancesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: StackInstanceApi.DeleteStackInstancesError,
      },
      options,
    );
  }

  /**
   * Describe Stack Instance
   *
   * @remarks
   * Returns the stack instance that's associated with the specified StackSet, Amazon Web Services
   * account, and Amazon Web Services Region. For a list of stack instances that are associated with
   * a specific StackSet, use ListStackInstances.
   *
   * @returns Success
   *
   * @throws {@link StackInstanceApi.DescribeStackInstanceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeStackInstance(
    request: StackInstanceApi.DescribeStackInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StackInstanceApi.DescribeStackInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeStackInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeStackInstanceRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: StackInstanceApi.DescribeStackInstanceError,
      },
      options,
    );
  }

  /**
   * List Stack Instances
   *
   * @remarks
   * Returns summary information about stack instances that are associated with the specified
   * StackSet. You can filter for stack instances that are associated with a specific Amazon Web
   * Services account name or Region, or that have a specific status.
   *
   * @returns Success
   *
   * @throws {@link StackInstanceApi.ListStackInstancesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listStackInstances(
    request: StackInstanceApi.ListStackInstancesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StackInstanceApi.ListStackInstancesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListStackInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListStackInstancesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: StackInstanceApi.ListStackInstancesError,
      },
      options,
    );
  }

  /**
   * Update Stack Instances
   *
   * @remarks
   * Updates the parameter values for stack instances for the specified accounts, within the
   * specified Amazon Web Services Regions. A stack instance refers to a stack in a specific account
   * and Region. You can only update stack instances in Amazon Web Services Regions and accounts
   * where they already exist; to create additional stack instances, use CreateStackInstances.
   * During StackSet updates, any parameters overridden for a stack instance aren't updated, but
   * retain their overridden value. You can only update the parameter values that are specified in
   * the StackSet. To add or delete a parameter itself, use UpdateStackSet to update the StackSet
   * template. If you add a parameter to a template, before you can override the parameter value
   * specified in the StackSet you must first use UpdateStackSet to update all stack instances with
   * the updated template and parameter value specified in the StackSet. Once a stack instance has
   * been updated with the new parameter, you can then override the parameter value using
   * UpdateStackInstances. The maximum number of organizational unit (OUs) supported by a
   * UpdateStackInstances operation is 50. If you need more than 50, consider the following options:
   * Batch pr
   *
   * @returns Success
   *
   * @throws {@link StackInstanceApi.UpdateStackInstancesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateStackInstances(
    request: StackInstanceApi.UpdateStackInstancesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, StackInstanceApi.UpdateStackInstancesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateStackInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUpdateStackInstancesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: StackInstanceApi.UpdateStackInstancesError,
      },
      options,
    );
  }
}

export namespace StackInstanceApi {
  export type CreateStackInstancesRequest = {
    body2: ActionCreateStackInstancesRequest;
  };

  export class CreateStackInstancesError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateStackInstancesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DeleteStackInstancesRequest = {
    body2: ActionDeleteStackInstancesRequest;
  };

  export class DeleteStackInstancesError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteStackInstancesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeStackInstanceRequest = {
    body2: ActionDescribeStackInstanceRequest;
  };

  export class DescribeStackInstanceError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeStackInstanceError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListStackInstancesRequest = {
    body2: ActionListStackInstancesRequest;
  };

  export class ListStackInstancesError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListStackInstancesError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type UpdateStackInstancesRequest = {
    body2: ActionUpdateStackInstancesRequest;
  };

  export class UpdateStackInstancesError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateStackInstancesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
