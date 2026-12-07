import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDescribeStackResourcesRequestSchema,
  type ActionDescribeStackResourcesRequest,
} from "../models/action-describe-stack-resources-request.js";
import {
  actionListStackResourcesRequestSchema,
  type ActionListStackResourcesRequest,
} from "../models/action-list-stack-resources-request.js";
import type { Servers } from "../servers.js";

export class Resources {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Stack Resources
   *
   * @remarks
   * Returns Amazon Web Services resource descriptions for running and deleted stacks. If StackName
   * is specified, all the associated resources that are part of the stack are returned. If
   * PhysicalResourceId is specified, the associated resources of the stack that the resource
   * belongs to are returned. Only the first 100 resources will be returned. If your stack has more
   * resources than this, you should use ListStackResources instead. For deleted stacks,
   * DescribeStackResources returns resource information for up to 90 days after the stack has been
   * deleted. You must specify either StackName or PhysicalResourceId, but not both. In addition,
   * you can specify LogicalResourceId to filter the returned result. For more information about
   * resources, the LogicalResourceId and PhysicalResourceId, see the CloudFormation User Guide. A
   * ValidationError is returned if you specify both StackName and PhysicalResourceId in the same
   * request.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeStackResources(
    request: Resources.DescribeStackResourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeStackResources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeStackResourcesRequestSchema }],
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
   * List Stack Resources
   *
   * @remarks
   * Returns descriptions of all resources of the specified stack. For deleted stacks,
   * ListStackResources returns resource information for up to 90 days after the stack has been
   * deleted.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listStackResources(
    request: Resources.ListStackResourcesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListStackResources"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListStackResourcesRequestSchema }],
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

export namespace Resources {
  export type DescribeStackResourcesRequest = {
    body2: ActionDescribeStackResourcesRequest;
  };

  export type ListStackResourcesRequest = {
    body2: ActionListStackResourcesRequest;
  };
}
