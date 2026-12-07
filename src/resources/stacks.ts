import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateStackRequestSchema,
  type ActionCreateStackRequest,
} from "../models/action-create-stack-request.js";
import {
  actionDeleteStackRequestSchema,
  type ActionDeleteStackRequest,
} from "../models/action-delete-stack-request.js";
import {
  actionDescribeStacksRequestSchema,
  type ActionDescribeStacksRequest,
} from "../models/action-describe-stacks-request.js";
import {
  actionImportStacksToStackSetRequestSchema,
  type ActionImportStacksToStackSetRequest,
} from "../models/action-import-stacks-to-stack-set-request.js";
import {
  actionListStacksRequestSchema,
  type ActionListStacksRequest,
} from "../models/action-list-stacks-request.js";
import {
  actionUpdateStackRequestSchema,
  type ActionUpdateStackRequest,
} from "../models/action-update-stack-request.js";
import type { Servers } from "../servers.js";

export class Stacks {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Stack
   *
   * @remarks
   * Creates a stack as specified in the template. After the call completes successfully, the stack
   * creation starts. You can check the status of the stack through the DescribeStacks operation.
   * For more information about creating a stack and monitoring stack progress, see Managing Amazon
   * Web Services resources as a single unit with CloudFormation stacks in the CloudFormation User
   * Guide.
   *
   * @returns Success
   *
   * @throws {@link Stacks.CreateStackError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createStack(
    request: Stacks.CreateStackRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Stacks.CreateStackError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateStack"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateStackRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Stacks.CreateStackError,
      },
      options,
    );
  }

  /**
   * Delete Stack
   *
   * @remarks
   * Deletes a specified stack. Once the call completes successfully, stack deletion starts. Deleted
   * stacks don't show up in the DescribeStacks operation if the deletion has been completed
   * successfully. For more information about deleting a stack, see Delete a stack from the
   * CloudFormation console in the CloudFormation User Guide.
   *
   * @returns Success
   *
   * @throws {@link Stacks.DeleteStackError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteStack(
    request: Stacks.DeleteStackRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Stacks.DeleteStackError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteStack"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteStackRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Stacks.DeleteStackError,
      },
      options,
    );
  }

  /**
   * Describe Stacks
   *
   * @remarks
   * Returns the description for the specified stack; if no stack name was specified, then it
   * returns the description for all the stacks created. For more information about a stack's event
   * history, see Understand CloudFormation stack creation events in the CloudFormation User Guide.
   * If the stack doesn't exist, a ValidationError is returned.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeStacks(
    request: Stacks.DescribeStacksRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeStacks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeStacksRequestSchema }],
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
   * Import Stacks To Stack Set
   *
   * @remarks
   * Import existing stacks into a new StackSets. Use the stack import operation to import up to 10
   * stacks into a new StackSet in the same account as the source stack or in a different
   * administrator account and Region, by specifying the stack ID of the stack you intend to import.
   *
   * @returns Success
   *
   * @throws {@link Stacks.ImportStacksToStackSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  importStacksToStackSet(
    request: Stacks.ImportStacksToStackSetRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Stacks.ImportStacksToStackSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ImportStacksToStackSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionImportStacksToStackSetRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Stacks.ImportStacksToStackSetError,
      },
      options,
    );
  }

  /**
   * List Stacks
   *
   * @remarks
   * Returns the summary information for stacks whose status matches the specified
   * StackStatusFilter. Summary information for stacks that have been deleted is kept for 90 days
   * after the stack is deleted. If no StackStatusFilter is specified, summary information for all
   * stacks is returned (including existing stacks and stacks that have been deleted).
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listStacks(request: Stacks.ListStacksRequest, options?: RequestOptions): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListStacks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListStacksRequestSchema }],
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
   * Update Stack
   *
   * @remarks
   * Updates a stack as specified in the template. After the call completes successfully, the stack
   * update starts. You can check the status of the stack through the DescribeStacks action. To get
   * a copy of the template for an existing stack, you can use the GetTemplate action. For more
   * information about updating a stack and monitoring the progress of the update, see Managing
   * Amazon Web Services resources as a single unit with CloudFormation stacks in the CloudFormation
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link Stacks.UpdateStackError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateStack(
    request: Stacks.UpdateStackRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Stacks.UpdateStackError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateStack"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUpdateStackRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Stacks.UpdateStackError,
      },
      options,
    );
  }
}

export namespace Stacks {
  export type CreateStackRequest = {
    body2: ActionCreateStackRequest;
  };

  export class CreateStackError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateStackError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteStackRequest = {
    body2: ActionDeleteStackRequest;
  };

  export class DeleteStackError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteStackError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeStacksRequest = {
    body2: ActionDescribeStacksRequest;
  };

  export type ImportStacksToStackSetRequest = {
    body2: ActionImportStacksToStackSetRequest;
  };

  export class ImportStacksToStackSetError extends ApiError {
    declare readonly payload:
      | Declared<"error400", undefined>
      | Declared<"error409", undefined>
      | Declared<"error404", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ImportStacksToStackSetError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 409, kind: "error409", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListStacksRequest = {
    body2: ActionListStacksRequest;
  };

  export type UpdateStackRequest = {
    body2: ActionUpdateStackRequest;
  };

  export class UpdateStackError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateStackError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
