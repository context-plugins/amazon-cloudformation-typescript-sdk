import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateChangeSetRequestSchema,
  type ActionCreateChangeSetRequest,
} from "../models/action-create-change-set-request.js";
import {
  actionDeleteChangeSetRequestSchema,
  type ActionDeleteChangeSetRequest,
} from "../models/action-delete-change-set-request.js";
import {
  actionDescribeChangeSetRequestSchema,
  type ActionDescribeChangeSetRequest,
} from "../models/action-describe-change-set-request.js";
import {
  actionExecuteChangeSetRequestSchema,
  type ActionExecuteChangeSetRequest,
} from "../models/action-execute-change-set-request.js";
import {
  actionListChangeSetsRequestSchema,
  type ActionListChangeSetsRequest,
} from "../models/action-list-change-sets-request.js";
import type { Servers } from "../servers.js";

export class Changesets {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Change Set
   *
   * @remarks
   * Creates a list of changes that will be applied to a stack so that you can review the changes
   * before executing them. You can create a change set for a stack that doesn't exist or an
   * existing stack. If you create a change set for a stack that doesn't exist, the change set shows
   * all of the resources that CloudFormation will create. If you create a change set for an
   * existing stack, CloudFormation compares the stack's information with the information that you
   * submit in the change set and lists the differences. Use change sets to understand which
   * resources CloudFormation will create or change, and how it will change resources in an existing
   * stack, before you create or update a stack. To create a change set for a stack that doesn't
   * exist, for the ChangeSetType parameter, specify CREATE. To create a change set for an existing
   * stack, specify UPDATE for the ChangeSetType parameter. To create a change set for an import
   * operation, specify IMPORT for the ChangeSetType parameter. After the CreateChangeSet call
   * successfully completes, CloudFormation starts creating the change set. To check the status of
   * the change set or to review it, use the DescribeChangeSet action. When you are satisfied with
   *
   * @returns Success
   *
   * @throws {@link Changesets.CreateChangeSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createChangeSet(
    request: Changesets.CreateChangeSetRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Changesets.CreateChangeSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateChangeSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateChangeSetRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Changesets.CreateChangeSetError,
      },
      options,
    );
  }

  /**
   * Delete Change Set
   *
   * @remarks
   * Deletes the specified change set. Deleting change sets ensures that no one executes the wrong
   * change set. If the call successfully completes, CloudFormation successfully deleted the change
   * set. If IncludeNestedStacks specifies True during the creation of the nested change set, then
   * DeleteChangeSet will delete all change sets that belong to the stacks hierarchy and will also
   * delete all change sets for nested stacks with the status of REVIEW_IN_PROGRESS.
   *
   * @returns Success
   *
   * @throws {@link Changesets.DeleteChangeSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteChangeSet(
    request: Changesets.DeleteChangeSetRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Changesets.DeleteChangeSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteChangeSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteChangeSetRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Changesets.DeleteChangeSetError,
      },
      options,
    );
  }

  /**
   * Describe Change Set
   *
   * @remarks
   * Returns the inputs for the change set and a list of changes that CloudFormation will make if
   * you execute the change set. For more information, see Update CloudFormation stacks using change
   * sets in the CloudFormation User Guide.
   *
   * @returns Success
   *
   * @throws {@link Changesets.DescribeChangeSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeChangeSet(
    request: Changesets.DescribeChangeSetRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Changesets.DescribeChangeSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeChangeSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeChangeSetRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Changesets.DescribeChangeSetError,
      },
      options,
    );
  }

  /**
   * Execute Change Set
   *
   * @remarks
   * Updates a stack using the input information that was provided when the specified change set was
   * created. After the call successfully completes, CloudFormation starts updating the stack. Use
   * the DescribeStacks action to view the status of the update. When you execute a change set,
   * CloudFormation deletes all other change sets associated with the stack because they aren't
   * valid for the updated stack. If a stack policy is associated with the stack, CloudFormation
   * enforces the policy during the update. You can't specify a temporary stack policy that
   * overrides the current policy. To create a change set for the entire stack hierarchy,
   * IncludeNestedStacks must have been set to True.
   *
   * @returns Success
   *
   * @throws {@link Changesets.ExecuteChangeSetError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  executeChangeSet(
    request: Changesets.ExecuteChangeSetRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Changesets.ExecuteChangeSetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ExecuteChangeSet"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionExecuteChangeSetRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Changesets.ExecuteChangeSetError,
      },
      options,
    );
  }

  /**
   * List Change Sets
   *
   * @remarks
   * Returns the ID and status of each active change set for a stack. For example, CloudFormation
   * lists change sets that are in the CREATE_IN_PROGRESS or CREATE_PENDING state.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listChangeSets(
    request: Changesets.ListChangeSetsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListChangeSets"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListChangeSetsRequestSchema }],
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

export namespace Changesets {
  export type CreateChangeSetRequest = {
    body2: ActionCreateChangeSetRequest;
  };

  export class CreateChangeSetError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateChangeSetError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteChangeSetRequest = {
    body2: ActionDeleteChangeSetRequest;
  };

  export class DeleteChangeSetError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteChangeSetError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeChangeSetRequest = {
    body2: ActionDescribeChangeSetRequest;
  };

  export class DescribeChangeSetError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeChangeSetError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ExecuteChangeSetRequest = {
    body2: ActionExecuteChangeSetRequest;
  };

  export class ExecuteChangeSetError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ExecuteChangeSetError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListChangeSetsRequest = {
    body2: ActionListChangeSetsRequest;
  };
}
