import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionCreateGeneratedTemplateRequestSchema,
  type ActionCreateGeneratedTemplateRequest,
} from "../models/action-create-generated-template-request.js";
import {
  actionDeleteGeneratedTemplateRequestSchema,
  type ActionDeleteGeneratedTemplateRequest,
} from "../models/action-delete-generated-template-request.js";
import {
  actionDescribeGeneratedTemplateRequestSchema,
  type ActionDescribeGeneratedTemplateRequest,
} from "../models/action-describe-generated-template-request.js";
import {
  actionGetGeneratedTemplateRequestSchema,
  type ActionGetGeneratedTemplateRequest,
} from "../models/action-get-generated-template-request.js";
import {
  actionListGeneratedTemplatesRequestSchema,
  type ActionListGeneratedTemplatesRequest,
} from "../models/action-list-generated-templates-request.js";
import {
  actionUpdateGeneratedTemplateRequestSchema,
  type ActionUpdateGeneratedTemplateRequest,
} from "../models/action-update-generated-template-request.js";
import type { Servers } from "../servers.js";

export class GeneratedTemplate {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Generated Template
   *
   * @remarks
   * Creates a template from existing resources that are not already managed with CloudFormation.
   * You can check the status of the template generation using the DescribeGeneratedTemplate API
   * action.
   *
   * @returns Success
   *
   * @throws {@link GeneratedTemplate.CreateGeneratedTemplateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createGeneratedTemplate(
    request: GeneratedTemplate.CreateGeneratedTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, GeneratedTemplate.CreateGeneratedTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=CreateGeneratedTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionCreateGeneratedTemplateRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: GeneratedTemplate.CreateGeneratedTemplateError,
      },
      options,
    );
  }

  /**
   * Delete Generated Template
   *
   * @remarks
   * Deleted a generated template.
   *
   * @returns Success
   *
   * @throws {@link GeneratedTemplate.DeleteGeneratedTemplateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteGeneratedTemplate(
    request: GeneratedTemplate.DeleteGeneratedTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, GeneratedTemplate.DeleteGeneratedTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeleteGeneratedTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeleteGeneratedTemplateRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: GeneratedTemplate.DeleteGeneratedTemplateError,
      },
      options,
    );
  }

  /**
   * Describe Generated Template
   *
   * @remarks
   * Describes a generated template. The output includes details about the progress of the creation
   * of a generated template started by a CreateGeneratedTemplate API action or the update of a
   * generated template started with an UpdateGeneratedTemplate API action.
   *
   * @returns Success
   *
   * @throws {@link GeneratedTemplate.DescribeGeneratedTemplateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeGeneratedTemplate(
    request: GeneratedTemplate.DescribeGeneratedTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, GeneratedTemplate.DescribeGeneratedTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeGeneratedTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [
            { name: "body", value: request.body2, schema: actionDescribeGeneratedTemplateRequestSchema },
          ],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: GeneratedTemplate.DescribeGeneratedTemplateError,
      },
      options,
    );
  }

  /**
   * Get Generated Template
   *
   * @remarks
   * Retrieves a generated template. If the template is in an InProgress or Pending status then the
   * template returned will be the template when the template was last in a Complete status. If the
   * template has not yet been in a Complete status then an empty template will be returned.
   *
   * @returns Success
   *
   * @throws {@link GeneratedTemplate.GetGeneratedTemplateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getGeneratedTemplate(
    request: GeneratedTemplate.GetGeneratedTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, GeneratedTemplate.GetGeneratedTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetGeneratedTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetGeneratedTemplateRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: GeneratedTemplate.GetGeneratedTemplateError,
      },
      options,
    );
  }

  /**
   * List Generated Templates
   *
   * @remarks
   * Lists your generated templates in this Region.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listGeneratedTemplates(
    request: GeneratedTemplate.ListGeneratedTemplatesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListGeneratedTemplates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListGeneratedTemplatesRequestSchema }],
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
   * Update Generated Template
   *
   * @remarks
   * Updates a generated template. This can be used to change the name, add and remove resources,
   * refresh resources, and change the DeletionPolicy and UpdateReplacePolicy settings. You can
   * check the status of the update to the generated template using the DescribeGeneratedTemplate
   * API action.
   *
   * @returns Success
   *
   * @throws {@link GeneratedTemplate.UpdateGeneratedTemplateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateGeneratedTemplate(
    request: GeneratedTemplate.UpdateGeneratedTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, GeneratedTemplate.UpdateGeneratedTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=UpdateGeneratedTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionUpdateGeneratedTemplateRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: GeneratedTemplate.UpdateGeneratedTemplateError,
      },
      options,
    );
  }
}

export namespace GeneratedTemplate {
  export type CreateGeneratedTemplateRequest = {
    body2: ActionCreateGeneratedTemplateRequest;
  };

  export class CreateGeneratedTemplateError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error429", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateGeneratedTemplateError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 429, kind: "error429", decode: { kind: "empty" } },
    ];
  }

  export type DeleteGeneratedTemplateRequest = {
    body2: ActionDeleteGeneratedTemplateRequest;
  };

  export class DeleteGeneratedTemplateError extends ApiError {
    declare readonly payload: Declared<"error429", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteGeneratedTemplateError> = [
      { on: 429, kind: "error429", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeGeneratedTemplateRequest = {
    body2: ActionDescribeGeneratedTemplateRequest;
  };

  export class DescribeGeneratedTemplateError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeGeneratedTemplateError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetGeneratedTemplateRequest = {
    body2: ActionGetGeneratedTemplateRequest;
  };

  export class GetGeneratedTemplateError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetGeneratedTemplateError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListGeneratedTemplatesRequest = {
    body2: ActionListGeneratedTemplatesRequest;
  };

  export type UpdateGeneratedTemplateRequest = {
    body2: ActionUpdateGeneratedTemplateRequest;
  };

  export class UpdateGeneratedTemplateError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateGeneratedTemplateError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
