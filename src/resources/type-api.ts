import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  actionDeregisterTypeRequestSchema,
  type ActionDeregisterTypeRequest,
} from "../models/action-deregister-type-request.js";
import {
  actionDescribeTypeRequestSchema,
  type ActionDescribeTypeRequest,
} from "../models/action-describe-type-request.js";
import {
  actionListTypesRequestSchema,
  type ActionListTypesRequest,
} from "../models/action-list-types-request.js";
import {
  actionRegisterTypeRequestSchema,
  type ActionRegisterTypeRequest,
} from "../models/action-register-type-request.js";
import {
  actionTestTypeRequestSchema,
  type ActionTestTypeRequest,
} from "../models/action-test-type-request.js";
import type { Servers } from "../servers.js";

export class TypeApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Deregister Type
   *
   * @remarks
   * Marks an extension or extension version as DEPRECATED in the CloudFormation registry, removing
   * it from active use. Deprecated extensions or extension versions cannot be used in
   * CloudFormation operations. To deregister an entire extension, you must individually deregister
   * all active versions of that extension. If an extension has only a single active version,
   * deregistering that version results in the extension itself being deregistered and marked as
   * deprecated in the registry. You can't deregister the default version of an extension if there
   * are other active version of that extension. If you do deregister the default version of an
   * extension, the extension type itself is deregistered as well and marked as deprecated. To view
   * the deprecation status of an extension or extension version, use DescribeType. For more
   * information, see Remove third-party private extensions from your account in the CloudFormation
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link TypeApi.DeregisterTypeError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deregisterType(
    request: TypeApi.DeregisterTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TypeApi.DeregisterTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DeregisterType"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDeregisterTypeRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TypeApi.DeregisterTypeError,
      },
      options,
    );
  }

  /**
   * Describe Type
   *
   * @remarks
   * Returns detailed information about an extension from the CloudFormation registry in your
   * current account and Region. If you specify a VersionId, DescribeType returns information about
   * that specific extension version. Otherwise, it returns information about the default extension
   * version. For more information, see Edit configuration data for extensions in your account in
   * the CloudFormation User Guide.
   *
   * @returns Success
   *
   * @throws {@link TypeApi.DescribeTypeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeType(
    request: TypeApi.DescribeTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TypeApi.DescribeTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=DescribeType"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionDescribeTypeRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TypeApi.DescribeTypeError,
      },
      options,
    );
  }

  /**
   * List Types
   *
   * @remarks
   * Returns summary information about all extensions, including your private resource types,
   * modules, and Hooks as well as all public extensions from Amazon Web Services and third-party
   * publishers.
   *
   * @returns Success
   *
   * @throws {@link TypeApi.ListTypesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTypes(
    request: TypeApi.ListTypesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TypeApi.ListTypesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=ListTypes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionListTypesRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TypeApi.ListTypesError,
      },
      options,
    );
  }

  /**
   * Register Type
   *
   * @remarks
   * Registers an extension with the CloudFormation service. Registering an extension makes it
   * available for use in CloudFormation templates in your Amazon Web Services account, and
   * includes: Validating the extension schema. Determining which handlers, if any, have been
   * specified for the extension. Making the extension available for use in your account. For more
   * information about how to develop extensions and ready them for registration, see Creating
   * resource types using the CloudFormation CLI in the CloudFormation Command Line Interface (CLI)
   * User Guide. You can have a maximum of 50 resource extension versions registered at a time. This
   * maximum is per account and per Region. Use DeregisterType to deregister specific extension
   * versions if necessary. Once you have initiated a registration request using RegisterType, you
   * can use DescribeTypeRegistration to monitor the progress of the registration request. Once you
   * have registered a private extension in your account and Region, use SetTypeConfiguration to
   * specify configuration properties for the extension. For more information, see Edit
   * configuration data for extensions in your account in the CloudFormation User Guide.
   *
   * @returns Success
   *
   * @throws {@link TypeApi.RegisterTypeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  registerType(
    request: TypeApi.RegisterTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TypeApi.RegisterTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=RegisterType"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionRegisterTypeRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TypeApi.RegisterTypeError,
      },
      options,
    );
  }

  /**
   * Test Type
   *
   * @remarks
   * Tests a registered extension to make sure it meets all necessary requirements for being
   * published in the CloudFormation registry. For resource types, this includes passing all
   * contracts tests defined for the type. For modules, this includes determining if the module's
   * model meets all necessary requirements. For more information, see Testing your public extension
   * before publishing in the CloudFormation Command Line Interface (CLI) User Guide. If you don't
   * specify a version, CloudFormation uses the default version of the extension in your account and
   * Region for testing. To perform testing, CloudFormation assumes the execution role specified
   * when the type was registered. For more information, see RegisterType. Once you've initiated
   * testing on an extension using TestType, you can pass the returned TypeVersionArn into
   * DescribeType to monitor the current test status and test status description for the extension.
   * An extension must have a test status of PASSED before it can be published. For more
   * information, see Publishing extensions to make them available for public use in the
   * CloudFormation Command Line Interface (CLI) User Guide.
   *
   * @returns Success
   *
   * @throws {@link TypeApi.TestTypeError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonCloudformationError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  testType(
    request: TypeApi.TestTypeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, TypeApi.TestTypeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/?Action=TestType"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "formUrlEncoded",
          value: [{ name: "body", value: request.body2, schema: actionTestTypeRequestSchema }],
        },
      },
      {
        success: { kind: "empty" },
        errorFactory: TypeApi.TestTypeError,
      },
      options,
    );
  }
}

export namespace TypeApi {
  export type DeregisterTypeRequest = {
    body2: ActionDeregisterTypeRequest;
  };

  export class DeregisterTypeError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeregisterTypeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTypeRequest = {
    body2: ActionDescribeTypeRequest;
  };

  export class DescribeTypeError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTypeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type ListTypesRequest = {
    body2: ActionListTypesRequest;
  };

  export class ListTypesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTypesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RegisterTypeRequest = {
    body2: ActionRegisterTypeRequest;
  };

  export class RegisterTypeError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RegisterTypeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TestTypeRequest = {
    body2: ActionTestTypeRequest;
  };

  export class TestTypeError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TestTypeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }
}
