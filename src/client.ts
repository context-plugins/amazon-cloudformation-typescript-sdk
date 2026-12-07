import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Changesets } from "./resources/changesets.js";
import { GeneratedTemplate } from "./resources/generated-template.js";
import { Operations } from "./resources/operations.js";
import { ResourceScan } from "./resources/resource-scan.js";
import { Resources } from "./resources/resources.js";
import { StackInstanceApi } from "./resources/stack-instance-api.js";
import { StackRefactor } from "./resources/stack-refactor.js";
import { StackSetApi } from "./resources/stack-set-api.js";
import { StackSetOperationApi } from "./resources/stack-set-operation-api.js";
import { Stacks } from "./resources/stacks.js";
import { Templates } from "./resources/templates.js";
import { TypeApi } from "./resources/type-api.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS CloudFormation. 5 operation(s).
 */
export class AmazonCloudformationClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #changesets?: Changesets;
  #generatedTemplate?: GeneratedTemplate;
  #operations?: Operations;
  #resourceScan?: ResourceScan;
  #resources?: Resources;
  #stackInstanceApi?: StackInstanceApi;
  #stackRefactor?: StackRefactor;
  #stackSetApi?: StackSetApi;
  #stackSetOperationApi?: StackSetOperationApi;
  #stacks?: Stacks;
  #templates?: Templates;
  #typeApi?: TypeApi;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_CLOUDFORMATION_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonCloudformationClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get changesets(): Changesets {
    return (this.#changesets ??= new Changesets(this.#rawClient, this.#servers, this.#auth));
  }

  get generatedTemplate(): GeneratedTemplate {
    return (this.#generatedTemplate ??= new GeneratedTemplate(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get resourceScan(): ResourceScan {
    return (this.#resourceScan ??= new ResourceScan(this.#rawClient, this.#servers, this.#auth));
  }

  get resources(): Resources {
    return (this.#resources ??= new Resources(this.#rawClient, this.#servers, this.#auth));
  }

  get stackInstanceApi(): StackInstanceApi {
    return (this.#stackInstanceApi ??= new StackInstanceApi(this.#rawClient, this.#servers, this.#auth));
  }

  get stackRefactor(): StackRefactor {
    return (this.#stackRefactor ??= new StackRefactor(this.#rawClient, this.#servers, this.#auth));
  }

  get stackSetApi(): StackSetApi {
    return (this.#stackSetApi ??= new StackSetApi(this.#rawClient, this.#servers, this.#auth));
  }

  get stackSetOperationApi(): StackSetOperationApi {
    return (this.#stackSetOperationApi ??= new StackSetOperationApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get stacks(): Stacks {
    return (this.#stacks ??= new Stacks(this.#rawClient, this.#servers, this.#auth));
  }

  get templates(): Templates {
    return (this.#templates ??= new Templates(this.#rawClient, this.#servers, this.#auth));
  }

  get typeApi(): TypeApi {
    return (this.#typeApi ??= new TypeApi(this.#rawClient, this.#servers, this.#auth));
  }
}
