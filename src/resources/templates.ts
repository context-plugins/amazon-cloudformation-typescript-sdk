import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionGetTemplateRequestSchema,
  type ActionGetTemplateRequest,
} from "../models/action-get-template-request.js";
import {
  actionGetTemplateSummaryRequestSchema,
  type ActionGetTemplateSummaryRequest,
} from "../models/action-get-template-summary-request.js";
import {
  actionValidateTemplateRequestSchema,
  type ActionValidateTemplateRequest,
} from "../models/action-validate-template-request.js";
import type { Servers } from "../servers.js";

export class Templates {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Template
   *
   * @remarks
   * Returns the template body for a specified stack. You can get the template for running or
   * deleted stacks. For deleted stacks, GetTemplate returns the template for up to 90 days after
   * the stack has been deleted. If the template doesn't exist, a ValidationError is returned.
   *
   * @returns Success
   *
   * @throws {@link Templates.GetTemplateError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getTemplate(
    request: Templates.GetTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Templates.GetTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetTemplateRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Templates.GetTemplateError,
      },
      options,
    );
  }

  /**
   * Get Template Summary
   *
   * @remarks
   * Returns information about a new or existing template. The GetTemplateSummary action is useful
   * for viewing parameter information, such as default parameter values and parameter types, before
   * you create or update a stack or StackSet. You can use the GetTemplateSummary action when you
   * submit a template, or you can get template information for a StackSet, or a running or deleted
   * stack. For deleted stacks, GetTemplateSummary returns the template information for up to 90
   * days after the stack has been deleted. If the template doesn't exist, a ValidationError is
   * returned.
   *
   * @returns Success
   *
   * @throws {@link Templates.GetTemplateSummary2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getTemplateSummary2(
    request: Templates.GetTemplateSummary2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Templates.GetTemplateSummary2Error> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=GetTemplateSummary"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionGetTemplateSummaryRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: Templates.GetTemplateSummary2Error,
      },
      options,
    );
  }

  /**
   * Validate Template
   *
   * @remarks
   * Validates a specified template. CloudFormation first checks if the template is valid JSON. If
   * it isn't, CloudFormation checks if the template is valid YAML. If both these checks fail,
   * CloudFormation returns a template validation error.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  validateTemplate(
    request: Templates.ValidateTemplateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ValidateTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionValidateTemplateRequestSchema }],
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

export namespace Templates {
  export type GetTemplateRequest = {
    body2: ActionGetTemplateRequest;
  };

  export class GetTemplateError extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetTemplateError> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type GetTemplateSummary2Request = {
    body2: ActionGetTemplateSummaryRequest;
  };

  export class GetTemplateSummary2Error extends ApiError {
    declare readonly payload: Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetTemplateSummary2Error> = [
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ValidateTemplateRequest = {
    body2: ActionValidateTemplateRequest;
  };
}
