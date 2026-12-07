# Reference

> Source: [AmazonCloudformationClient](src/client.ts)

## Changesets

> Source: [Changesets](src/resources/changesets.ts)

<details>
<summary><code>createChangeSet(request: Changesets.CreateChangeSetRequest, options?: RequestOptions): ApiPromise&lt;undefined, Changesets.CreateChangeSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a list of changes that will be applied to a stack so that you can review the changes before executing them. You can create a change set for a stack that doesn't exist or an existing stack. If you create a change set for a stack that doesn't exist, the change set shows all of the resources that CloudFormation will create. If you create a change set for an existing stack, CloudFormation compares the stack's information with the information that you submit in the change set and lists the differences. Use change sets to understand which resources CloudFormation will create or change, and how it will change resources in an existing stack, before you create or update a stack. To create a change set for a stack that doesn't exist, for the ChangeSetType parameter, specify CREATE. To create a change set for an existing stack, specify UPDATE for the ChangeSetType parameter. To create a change set for an import operation, specify IMPORT for the ChangeSetType parameter. After the CreateChangeSet call successfully completes, CloudFormation starts creating the change set. To check the status of the change set or to review it, use the DescribeChangeSet action. When you are satisfied with 

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.changesets.createChangeSet({
    body2: { stackName: "some example string", changeSetName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Changesets.CreateChangeSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.changesets
  .createChangeSet({ body2: { stackName: "some example string", changeSetName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateChangeSetRequest](src/models/action-create-change-set-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.changesets.createChangeSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Changesets.CreateChangeSetError](src/resources/changesets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.changesets.createChangeSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Changesets.CreateChangeSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteChangeSet(request: Changesets.DeleteChangeSetRequest, options?: RequestOptions): ApiPromise&lt;undefined, Changesets.DeleteChangeSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified change set. Deleting change sets ensures that no one executes the wrong change set. If the call successfully completes, CloudFormation successfully deleted the change set. If IncludeNestedStacks specifies True during the creation of the nested change set, then DeleteChangeSet will delete all change sets that belong to the stacks hierarchy and will also delete all change sets for nested stacks with the status of REVIEW_IN_PROGRESS.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.changesets.deleteChangeSet({ body2: { changeSetName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Changesets.DeleteChangeSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.changesets
  .deleteChangeSet({ body2: { changeSetName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteChangeSetRequest](src/models/action-delete-change-set-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.changesets.deleteChangeSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Changesets.DeleteChangeSetError](src/resources/changesets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.changesets.deleteChangeSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Changesets.DeleteChangeSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeChangeSet(request: Changesets.DescribeChangeSetRequest, options?: RequestOptions): ApiPromise&lt;undefined, Changesets.DescribeChangeSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the inputs for the change set and a list of changes that CloudFormation will make if you execute the change set. For more information, see Update CloudFormation stacks using change sets in the CloudFormation User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.changesets.describeChangeSet({ body2: { changeSetName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Changesets.DescribeChangeSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.changesets
  .describeChangeSet({ body2: { changeSetName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeChangeSetRequest](src/models/action-describe-change-set-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.changesets.describeChangeSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Changesets.DescribeChangeSetError](src/resources/changesets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.changesets.describeChangeSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Changesets.DescribeChangeSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>executeChangeSet(request: Changesets.ExecuteChangeSetRequest, options?: RequestOptions): ApiPromise&lt;undefined, Changesets.ExecuteChangeSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a stack using the input information that was provided when the specified change set was created. After the call successfully completes, CloudFormation starts updating the stack. Use the DescribeStacks action to view the status of the update. When you execute a change set, CloudFormation deletes all other change sets associated with the stack because they aren't valid for the updated stack. If a stack policy is associated with the stack, CloudFormation enforces the policy during the update. You can't specify a temporary stack policy that overrides the current policy. To create a change set for the entire stack hierarchy, IncludeNestedStacks must have been set to True.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.changesets.executeChangeSet({ body2: { changeSetName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Changesets.ExecuteChangeSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.changesets
  .executeChangeSet({ body2: { changeSetName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionExecuteChangeSetRequest](src/models/action-execute-change-set-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.changesets.executeChangeSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Changesets.ExecuteChangeSetError](src/resources/changesets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.changesets.executeChangeSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Changesets.ExecuteChangeSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listChangeSets(request: Changesets.ListChangeSetsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the ID and status of each active change set for a stack. For example, CloudFormation lists change sets that are in the CREATE_IN_PROGRESS or CREATE_PENDING state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.changesets.listChangeSets({ body2: { stackName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.changesets
  .listChangeSets({ body2: { stackName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListChangeSetsRequest](src/models/action-list-change-sets-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.changesets.listChangeSets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.changesets.listChangeSets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## GeneratedTemplate

> Source: [GeneratedTemplate](src/resources/generated-template.ts)

<details>
<summary><code>createGeneratedTemplate(request: GeneratedTemplate.CreateGeneratedTemplateRequest, options?: RequestOptions): ApiPromise&lt;undefined, GeneratedTemplate.CreateGeneratedTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a template from existing resources that are not already managed with CloudFormation. You can check the status of the template generation using the DescribeGeneratedTemplate API action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.generatedTemplate.createGeneratedTemplate({
    body2: { generatedTemplateName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type GeneratedTemplate.CreateGeneratedTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.generatedTemplate
  .createGeneratedTemplate({ body2: { generatedTemplateName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateGeneratedTemplateRequest](src/models/action-create-generated-template-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.generatedTemplate.createGeneratedTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GeneratedTemplate.CreateGeneratedTemplateError](src/resources/generated-template.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.generatedTemplate.createGeneratedTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GeneratedTemplate.CreateGeneratedTemplateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteGeneratedTemplate(request: GeneratedTemplate.DeleteGeneratedTemplateRequest, options?: RequestOptions): ApiPromise&lt;undefined, GeneratedTemplate.DeleteGeneratedTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deleted a generated template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.generatedTemplate.deleteGeneratedTemplate({
    body2: { generatedTemplateName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type GeneratedTemplate.DeleteGeneratedTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.generatedTemplate
  .deleteGeneratedTemplate({ body2: { generatedTemplateName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteGeneratedTemplateRequest](src/models/action-delete-generated-template-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.generatedTemplate.deleteGeneratedTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GeneratedTemplate.DeleteGeneratedTemplateError](src/resources/generated-template.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.generatedTemplate.deleteGeneratedTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GeneratedTemplate.DeleteGeneratedTemplateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeGeneratedTemplate(request: GeneratedTemplate.DescribeGeneratedTemplateRequest, options?: RequestOptions): ApiPromise&lt;undefined, GeneratedTemplate.DescribeGeneratedTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes a generated template. The output includes details about the progress of the creation of a generated template started by a CreateGeneratedTemplate API action or the update of a generated template started with an UpdateGeneratedTemplate API action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.generatedTemplate.describeGeneratedTemplate({
    body2: { generatedTemplateName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type GeneratedTemplate.DescribeGeneratedTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.generatedTemplate
  .describeGeneratedTemplate({ body2: { generatedTemplateName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeGeneratedTemplateRequest](src/models/action-describe-generated-template-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.generatedTemplate.describeGeneratedTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GeneratedTemplate.DescribeGeneratedTemplateError](src/resources/generated-template.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.generatedTemplate.describeGeneratedTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GeneratedTemplate.DescribeGeneratedTemplateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getGeneratedTemplate(request: GeneratedTemplate.GetGeneratedTemplateRequest, options?: RequestOptions): ApiPromise&lt;undefined, GeneratedTemplate.GetGeneratedTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a generated template. If the template is in an InProgress or Pending status then the template returned will be the template when the template was last in a Complete status. If the template has not yet been in a Complete status then an empty template will be returned.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.generatedTemplate.getGeneratedTemplate({
    body2: { generatedTemplateName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type GeneratedTemplate.GetGeneratedTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.generatedTemplate
  .getGeneratedTemplate({ body2: { generatedTemplateName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetGeneratedTemplateRequest](src/models/action-get-generated-template-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.generatedTemplate.getGeneratedTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GeneratedTemplate.GetGeneratedTemplateError](src/resources/generated-template.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.generatedTemplate.getGeneratedTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GeneratedTemplate.GetGeneratedTemplateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGeneratedTemplates(request: GeneratedTemplate.ListGeneratedTemplatesRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists your generated templates in this Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.generatedTemplate.listGeneratedTemplates({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.generatedTemplate.listGeneratedTemplates({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListGeneratedTemplatesRequest](src/models/action-list-generated-templates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.generatedTemplate.listGeneratedTemplates(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.generatedTemplate.listGeneratedTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateGeneratedTemplate(request: GeneratedTemplate.UpdateGeneratedTemplateRequest, options?: RequestOptions): ApiPromise&lt;undefined, GeneratedTemplate.UpdateGeneratedTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a generated template. This can be used to change the name, add and remove resources, refresh resources, and change the DeletionPolicy and UpdateReplacePolicy settings. You can check the status of the update to the generated template using the DescribeGeneratedTemplate API action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.generatedTemplate.updateGeneratedTemplate({
    body2: { generatedTemplateName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type GeneratedTemplate.UpdateGeneratedTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.generatedTemplate
  .updateGeneratedTemplate({ body2: { generatedTemplateName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUpdateGeneratedTemplateRequest](src/models/action-update-generated-template-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.generatedTemplate.updateGeneratedTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[GeneratedTemplate.UpdateGeneratedTemplateError](src/resources/generated-template.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.generatedTemplate.updateGeneratedTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, GeneratedTemplate.UpdateGeneratedTemplateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>activateOrganizationsAccess(request: Operations.ActivateOrganizationsAccessRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ActivateOrganizationsAccessError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Activate trusted access with Organizations. With trusted access between StackSets and Organizations activated, the management account has permissions to create and manage StackSets for your organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.activateOrganizationsAccess({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ActivateOrganizationsAccessError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.activateOrganizationsAccess({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionActivateOrganizationsAccessRequest](src/models/action-activate-organizations-access-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.activateOrganizationsAccess(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ActivateOrganizationsAccessError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.activateOrganizationsAccess(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ActivateOrganizationsAccessError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>activateType(request: Operations.ActivateTypeRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ActivateTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Activates a public third-party extension, such as a resource or module, to make it available for use in stack templates in your current account and Region. It can also create CloudFormation Hooks, which allow you to evaluate resource configurations before CloudFormation provisions them. Hooks integrate with both CloudFormation and Cloud Control API operations. After you activate an extension, you can use SetTypeConfiguration to set specific properties for the extension. To see which extensions have been activated, use ListTypes. To see configuration details for an extension, use DescribeType. For more information, see Activate a third-party public extension in your account in the CloudFormation User Guide. For information about creating Hooks, see the CloudFormation Hooks User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.activateType({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ActivateTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.activateType({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionActivateTypeRequest](src/models/action-activate-type-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.activateType(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ActivateTypeError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.activateType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ActivateTypeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchDescribeTypeConfigurations(request: Operations.BatchDescribeTypeConfigurationsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.BatchDescribeTypeConfigurationsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns configuration data for the specified CloudFormation extensions, from the CloudFormation registry in your current account and Region. For more information, see Edit configuration data for extensions in your account in the CloudFormation User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.batchDescribeTypeConfigurations({ body2: { typeConfigurationIdentifiers: [{}] } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.BatchDescribeTypeConfigurationsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .batchDescribeTypeConfigurations({ body2: { typeConfigurationIdentifiers: [{}] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionBatchDescribeTypeConfigurationsRequest](src/models/action-batch-describe-type-configurations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.batchDescribeTypeConfigurations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.BatchDescribeTypeConfigurationsApiError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.batchDescribeTypeConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.BatchDescribeTypeConfigurationsApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelUpdateStack(request: Operations.CancelUpdateStackRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CancelUpdateStackError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels an update on the specified stack. If the call completes successfully, the stack rolls back the update and reverts to the previous stack configuration. You can cancel only stacks that are in the UPDATE_IN_PROGRESS state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.cancelUpdateStack({ body2: { stackName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CancelUpdateStackError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .cancelUpdateStack({ body2: { stackName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCancelUpdateStackRequest](src/models/action-cancel-update-stack-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.cancelUpdateStack(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CancelUpdateStackError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.cancelUpdateStack(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CancelUpdateStackError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>continueUpdateRollback(request: Operations.ContinueUpdateRollbackRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ContinueUpdateRollbackError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Continues rolling back a stack from UPDATE_ROLLBACK_FAILED to UPDATE_ROLLBACK_COMPLETE state. Depending on the cause of the failure, you can manually fix the error and continue the rollback. By continuing the rollback, you can return your stack to a working state (the UPDATE_ROLLBACK_COMPLETE state) and then try to update the stack again. A stack enters the UPDATE_ROLLBACK_FAILED state when CloudFormation can't roll back all changes after a failed stack update. For example, this might occur when a stack attempts to roll back to an old database that was deleted outside of CloudFormation. Because CloudFormation doesn't know the instance was deleted, it assumes the instance still exists and attempts to roll back to it, causing the update rollback to fail. For more information, see Continue rolling back an update in the CloudFormation User Guide. For information for troubleshooting a failed update rollback, see Update rollback failed. ForceRollback and ResourcesToSkip are mutually exclusive. For details, see ContinueUpdateRollbackInput$ForceRollback.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.continueUpdateRollback({ body2: { stackName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ContinueUpdateRollbackError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .continueUpdateRollback({ body2: { stackName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionContinueUpdateRollbackRequest](src/models/action-continue-update-rollback-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.continueUpdateRollback(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ContinueUpdateRollbackError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.continueUpdateRollback(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ContinueUpdateRollbackError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deactivateOrganizationsAccess(request: Operations.DeactivateOrganizationsAccessRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeactivateOrganizationsAccessError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deactivates trusted access with Organizations. If trusted access is deactivated, the management account does not have permissions to create and manage service-managed StackSets for your organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deactivateOrganizationsAccess({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeactivateOrganizationsAccessError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deactivateOrganizationsAccess({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeactivateOrganizationsAccessRequest](src/models/action-deactivate-organizations-access-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deactivateOrganizationsAccess(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeactivateOrganizationsAccessError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deactivateOrganizationsAccess(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeactivateOrganizationsAccessError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deactivateType(request: Operations.DeactivateTypeRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DeactivateTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deactivates a public third-party extension, such as a resource or module, or a CloudFormation Hook when you no longer use it. Deactivating an extension deletes the configuration details that are associated with it. To temporarily disable a CloudFormation Hook instead, you can use SetTypeConfiguration. Once deactivated, an extension can't be used in any CloudFormation operation. This includes stack update operations where the stack template includes the extension, even if no updates are being made to the extension. In addition, deactivated extensions aren't automatically updated if a new version of the extension is released. To see which extensions are currently activated, use ListTypes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.deactivateType({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DeactivateTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.deactivateType({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeactivateTypeRequest](src/models/action-deactivate-type-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.deactivateType(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DeactivateTypeError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.deactivateType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DeactivateTypeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAccountLimits(request: Operations.DescribeAccountLimitsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves your account's CloudFormation limits, such as the maximum number of stacks that you can create in your account. For more information about account limits, see Understand CloudFormation quotas in the CloudFormation User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeAccountLimits({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeAccountLimits({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeAccountLimitsRequest](src/models/action-describe-account-limits-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeAccountLimits(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.describeAccountLimits(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeChangeSetHooks(request: Operations.DescribeChangeSetHooksRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeChangeSetHooksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns Hook-related information for the change set and a list of changes that CloudFormation makes when you run the change set.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeChangeSetHooks({ body2: { changeSetName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeChangeSetHooksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeChangeSetHooks({ body2: { changeSetName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeChangeSetHooksRequest](src/models/action-describe-change-set-hooks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeChangeSetHooks(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeChangeSetHooksError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeChangeSetHooks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeChangeSetHooksError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEvents(request: Operations.DescribeEventsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns CloudFormation events based on flexible query criteria. Groups events by operation ID, enabling you to focus on individual stack operations during deployment. An operation is any action performed on a stack, including stack lifecycle actions (Create, Update, Delete, Rollback), change set creation, nested stack creation, and automatic rollbacks triggered by failures. Each operation has a unique identifier (Operation ID) and represents a discrete change attempt on the stack. Returns different types of events including: Progress events - Status updates during stack operation execution. Validation errors - Failures from CloudFormation Early Validations. Provisioning errors - Resource creation and update failures. Hook invocation errors - Failures from CloudFormation Hook during stack operations. One of ChangeSetName, OperationId or StackName must be specified as input.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeEvents({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeEvents({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeEventsRequest](src/models/action-describe-events-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeEvents(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.describeEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeOrganizationsAccess(request: Operations.DescribeOrganizationsAccessRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeOrganizationsAccessError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the account's OrganizationAccess status. This API can be called either by the management account or the delegated administrator by using the CallAs parameter. This API can also be called without the CallAs parameter by the management account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeOrganizationsAccess({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeOrganizationsAccessError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describeOrganizationsAccess({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeOrganizationsAccessRequest](src/models/action-describe-organizations-access-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeOrganizationsAccess(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeOrganizationsAccessError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeOrganizationsAccess(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeOrganizationsAccessError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describePublisher(request: Operations.DescribePublisherRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribePublisherError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a CloudFormation extension publisher. If you don't supply a PublisherId, and you have registered as an extension publisher, DescribePublisher returns information about your own publisher account. For more information about registering as a publisher, see: RegisterPublisher Publishing extensions to make them available for public use in the CloudFormation Command Line Interface (CLI) User Guide

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describePublisher({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribePublisherError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.describePublisher({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribePublisherRequest](src/models/action-describe-publisher-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describePublisher(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribePublisherError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describePublisher(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribePublisherError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeStackDriftDetectionStatus(request: Operations.DescribeStackDriftDetectionStatusRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a stack drift detection operation. A stack drift detection operation detects whether a stack's actual configuration differs, or has drifted, from its expected configuration, as defined in the stack template and any values specified as template parameters. A stack is considered to have drifted if one or more of its resources have drifted. For more information about stack and resource drift, see Detect unmanaged configuration changes to stacks and resources with drift detection. Use DetectStackDrift to initiate a stack drift detection operation. DetectStackDrift returns a StackDriftDetectionId you can use to monitor the progress of the operation using DescribeStackDriftDetectionStatus. Once the drift detection operation has completed, use DescribeStackResourceDrifts to return drift information about the stack and its resources.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeStackDriftDetectionStatus({
    body2: { stackDriftDetectionId: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeStackDriftDetectionStatus({ body2: { stackDriftDetectionId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeStackDriftDetectionStatusRequest](src/models/action-describe-stack-drift-detection-status-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeStackDriftDetectionStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.describeStackDriftDetectionStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeStackEvents(request: Operations.DescribeStackEventsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns all stack related events for a specified stack in reverse chronological order. For more information about a stack's event history, see Understand CloudFormation stack creation events in the CloudFormation User Guide. You can list events for stacks that have failed to create or have been deleted by specifying the unique stack identifier (stack ID).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeStackEvents({ body2: { stackName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeStackEvents({ body2: { stackName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeStackEventsRequest](src/models/action-describe-stack-events-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeStackEvents(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.describeStackEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeStackResource(request: Operations.DescribeStackResourceRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a description of the specified resource in the specified stack. For deleted stacks, DescribeStackResource returns resource information for up to 90 days after the stack has been deleted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeStackResource({
    body2: { stackName: "some example string", logicalResourceId: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeStackResource({
    body2: { stackName: "some example string", logicalResourceId: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeStackResourceRequest](src/models/action-describe-stack-resource-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeStackResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.describeStackResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeStackResourceDrifts(request: Operations.DescribeStackResourceDriftsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns drift information for the resources that have been checked for drift in the specified stack. This includes actual and expected configuration values for resources where CloudFormation detects configuration drift. For a given stack, there will be one StackResourceDrift for each stack resource that has been checked for drift. Resources that haven't yet been checked for drift aren't included. Resources that don't currently support drift detection aren't checked, and so not included. For a list of resources that support drift detection, see Resource type support for imports and drift detection. Use DetectStackResourceDrift to detect drift on individual resources, or DetectStackDrift to detect drift on all supported resources for a given stack.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeStackResourceDrifts({ body2: { stackName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeStackResourceDrifts({ body2: { stackName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeStackResourceDriftsRequest](src/models/action-describe-stack-resource-drifts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeStackResourceDrifts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.describeStackResourceDrifts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTypeRegistration(request: Operations.DescribeTypeRegistrationRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeTypeRegistrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about an extension's registration, including its current status and type and version identifiers. When you initiate a registration request using RegisterType, you can then use DescribeTypeRegistration to monitor the progress of that registration request. Once the registration request has completed, use DescribeType to return detailed information about an extension.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeTypeRegistration({ body2: { registrationToken: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeTypeRegistrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeTypeRegistration({ body2: { registrationToken: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeTypeRegistrationRequest](src/models/action-describe-type-registration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeTypeRegistration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeTypeRegistrationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeTypeRegistration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeTypeRegistrationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detectStackDrift(request: Operations.DetectStackDriftRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Detects whether a stack's actual configuration differs, or has drifted, from its expected configuration, as defined in the stack template and any values specified as template parameters. For each resource in the stack that supports drift detection, CloudFormation compares the actual configuration of the resource with its expected template configuration. Only resource properties explicitly defined in the stack template are checked for drift. A stack is considered to have drifted if one or more of its resources differ from their expected template configurations. For more information, see Detect unmanaged configuration changes to stacks and resources with drift detection. Use DetectStackDrift to detect drift on all supported resources for a given stack, or DetectStackResourceDrift to detect drift on individual resources. For a list of stack resources that currently support drift detection, see Resource type support for imports and drift detection. DetectStackDrift can take up to several minutes, depending on the number of resources contained within the stack. Use DescribeStackDriftDetectionStatus to monitor the progress of a detect stack drift operation. Once the drift detection opera

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.detectStackDrift({ body2: { stackName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .detectStackDrift({ body2: { stackName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDetectStackDriftRequest](src/models/action-detect-stack-drift-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.detectStackDrift(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.detectStackDrift(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detectStackResourceDrift(request: Operations.DetectStackResourceDriftRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about whether a resource's actual configuration differs, or has drifted, from its expected configuration, as defined in the stack template and any values specified as template parameters. This information includes actual and expected property values for resources in which CloudFormation detects drift. Only resource properties explicitly defined in the stack template are checked for drift. For more information about stack and resource drift, see Detect unmanaged configuration changes to stacks and resources with drift detection. Use DetectStackResourceDrift to detect drift on individual resources, or DetectStackDrift to detect drift on all resources in a given stack that support drift detection. Resources that don't currently support drift detection can't be checked. For a list of resources that support drift detection, see Resource type support for imports and drift detection.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.detectStackResourceDrift({
    body2: { stackName: "some example string", logicalResourceId: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .detectStackResourceDrift({
    body2: { stackName: "some example string", logicalResourceId: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDetectStackResourceDriftRequest](src/models/action-detect-stack-resource-drift-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.detectStackResourceDrift(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.detectStackResourceDrift(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>detectStackSetDrift(request: Operations.DetectStackSetDriftRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DetectStackSetDriftError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Detect drift on a StackSet. When CloudFormation performs drift detection on a StackSet, it performs drift detection on the stack associated with each stack instance in the StackSet. For more information, see Performing drift detection on CloudFormation StackSets. DetectStackSetDrift returns the OperationId of the StackSet drift detection operation. Use this operation id with DescribeStackSetOperation to monitor the progress of the drift detection operation. The drift detection operation may take some time, depending on the number of stack instances included in the StackSet, in addition to the number of resources included in each stack. Once the operation has completed, use the following actions to return drift information: Use DescribeStackSet to return detailed information about the stack set, including detailed information about the last completed drift operation performed on the StackSet. (Information about drift operations that are in progress isn't included.) Use ListStackInstances to return a list of stack instances belonging to the StackSet, including the drift status and last drift time checked of each instance. Use DescribeStackInstance to return detailed information about

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.detectStackSetDrift({ body2: { stackSetName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DetectStackSetDriftError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .detectStackSetDrift({ body2: { stackSetName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDetectStackSetDriftRequest](src/models/action-detect-stack-set-drift-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.detectStackSetDrift(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DetectStackSetDriftError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.detectStackSetDrift(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DetectStackSetDriftError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>estimateTemplateCost(request: Operations.EstimateTemplateCostRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the estimated monthly cost of a template. The return value is an Amazon Web Services Simple Monthly Calculator URL with a query string that describes the resources required to run the template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.estimateTemplateCost({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.estimateTemplateCost({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionEstimateTemplateCostRequest](src/models/action-estimate-template-cost-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.estimateTemplateCost(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.estimateTemplateCost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getHookResult(request: Operations.GetHookResultRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetHookResultError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves detailed information and remediation guidance for a Hook invocation result. If the Hook uses a KMS key to encrypt annotations, callers of the GetHookResult operation must have kms:Decrypt permissions. For more information, see KMS key policy and permissions for encrypting CloudFormation Hooks results at rest in the CloudFormation Hooks User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getHookResult({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetHookResultError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getHookResult({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetHookResultRequest](src/models/action-get-hook-result-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getHookResult(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetHookResultError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getHookResult(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetHookResultError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getStackPolicy(request: Operations.GetStackPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the stack policy for a specified stack. If a stack doesn't have a policy, a null value is returned.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getStackPolicy({ body2: { stackName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getStackPolicy({ body2: { stackName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetStackPolicyRequest](src/models/action-get-stack-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getStackPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.getStackPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTemplateSummary(request: Operations.GetTemplateSummaryRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetTemplateSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a new or existing template. The GetTemplateSummary action is useful for viewing parameter information, such as default parameter values and parameter types, before you create or update a stack or StackSet. You can use the GetTemplateSummary action when you submit a template, or you can get template information for a StackSet, or a running or deleted stack. For deleted stacks, GetTemplateSummary returns the template information for up to 90 days after the stack has been deleted. If the template doesn't exist, a ValidationError is returned.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getTemplateSummary({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetTemplateSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getTemplateSummary({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetTemplateSummaryRequest](src/models/action-get-template-summary-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getTemplateSummary(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetTemplateSummaryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getTemplateSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetTemplateSummaryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listExports(request: Operations.ListExportsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all exported output values in the account and Region in which you call this action. Use this action to see the exported output values that you can import into other stacks. To import values, use the Fn::ImportValue function. For more information, see Get exported outputs from a deployed CloudFormation stack.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listExports({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listExports({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListExportsRequest](src/models/action-list-exports-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listExports(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.listExports(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listHookResults(request: Operations.ListHookResultsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListHookResultsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns summaries of invoked Hooks. For more information, see View invocation summaries for CloudFormation Hooks in the CloudFormation Hooks User Guide. This operation supports the following parameter combinations: No parameters: Returns all Hook invocation summaries. TypeArn only: Returns summaries for a specific Hook. TypeArn and Status: Returns summaries for a specific Hook filtered by status. TargetId and TargetType: Returns summaries for a specific Hook invocation target.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listHookResults({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListHookResultsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listHookResults({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListHookResultsRequest](src/models/action-list-hook-results-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listHookResults(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListHookResultsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listHookResults(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListHookResultsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listImports(request: Operations.ListImportsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all stacks that are importing an exported output value. To modify or remove an exported output value, first use this action to see which stacks are using it. To see the exported output values in your account, see ListExports. For more information about importing an exported output value, see the Fn::ImportValue function.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listImports({ body2: { exportName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listImports({ body2: { exportName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListImportsRequest](src/models/action-list-imports-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listImports(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.listImports(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listResourceScanRelatedResources(request: Operations.ListResourceScanRelatedResourcesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListResourceScanRelatedResourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the related resources for a list of resources from a resource scan. The response indicates whether each returned resource is already managed by CloudFormation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listResourceScanRelatedResources({
    body2: {
      resourceScanId: "some example string",
      resources: [
        { resourceType: "some example string", resourceIdentifier: { key: "some example string" } },
      ],
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListResourceScanRelatedResourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listResourceScanRelatedResources({
    body2: {
      resourceScanId: "some example string",
      resources: [
        { resourceType: "some example string", resourceIdentifier: { key: "some example string" } },
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListResourceScanRelatedResourcesRequest](src/models/action-list-resource-scan-related-resources-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listResourceScanRelatedResources(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListResourceScanRelatedResourcesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listResourceScanRelatedResources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListResourceScanRelatedResourcesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listResourceScanResources(request: Operations.ListResourceScanResourcesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListResourceScanResourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the resources from a resource scan. The results can be filtered by resource identifier, resource type prefix, tag key, and tag value. Only resources that match all specified filters are returned. The response indicates whether each returned resource is already managed by CloudFormation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listResourceScanResources({ body2: { resourceScanId: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListResourceScanResourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listResourceScanResources({ body2: { resourceScanId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListResourceScanResourcesRequest](src/models/action-list-resource-scan-resources-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listResourceScanResources(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListResourceScanResourcesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listResourceScanResources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListResourceScanResourcesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStackInstanceResourceDrifts(request: Operations.ListStackInstanceResourceDriftsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListStackInstanceResourceDriftsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns drift information for resources in a stack instance. ListStackInstanceResourceDrifts returns drift information for the most recent drift detection operation. If an operation is in progress, it may only return partial results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listStackInstanceResourceDrifts({
    body2: {
      stackSetName: "some example string",
      stackInstanceAccount: "some example string",
      stackInstanceRegion: "some example string",
      operationId: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListStackInstanceResourceDriftsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listStackInstanceResourceDrifts({
    body2: {
      stackSetName: "some example string",
      stackInstanceAccount: "some example string",
      stackInstanceRegion: "some example string",
      operationId: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListStackInstanceResourceDriftsRequest](src/models/action-list-stack-instance-resource-drifts-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listStackInstanceResourceDrifts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListStackInstanceResourceDriftsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listStackInstanceResourceDrifts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListStackInstanceResourceDriftsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStackRefactorActions(request: Operations.ListStackRefactorActionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the stack refactor actions that will be taken after calling the ExecuteStackRefactor action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listStackRefactorActions({ body2: { stackRefactorId: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listStackRefactorActions({ body2: { stackRefactorId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListStackRefactorActionsRequest](src/models/action-list-stack-refactor-actions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listStackRefactorActions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.listStackRefactorActions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStackSetAutoDeploymentTargets(request: Operations.ListStackSetAutoDeploymentTargetsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListStackSetAutoDeploymentTargetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns summary information about deployment targets for a StackSet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listStackSetAutoDeploymentTargets({
    body2: { stackSetName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListStackSetAutoDeploymentTargetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listStackSetAutoDeploymentTargets({ body2: { stackSetName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListStackSetAutoDeploymentTargetsRequest](src/models/action-list-stack-set-auto-deployment-targets-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listStackSetAutoDeploymentTargets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListStackSetAutoDeploymentTargetsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listStackSetAutoDeploymentTargets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListStackSetAutoDeploymentTargetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStackSetOperationResults(request: Operations.ListStackSetOperationResultsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListStackSetOperationResultsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns summary information about the results of a StackSet operation. This API provides eventually consistent reads meaning it may take some time but will eventually return the most up-to-date data.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listStackSetOperationResults({
    body2: { stackSetName: "some example string", operationId: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListStackSetOperationResultsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listStackSetOperationResults({
    body2: { stackSetName: "some example string", operationId: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListStackSetOperationResultsRequest](src/models/action-list-stack-set-operation-results-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listStackSetOperationResults(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListStackSetOperationResultsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listStackSetOperationResults(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListStackSetOperationResultsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTypeRegistrations(request: Operations.ListTypeRegistrationsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListTypeRegistrationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of registration tokens for the specified extension(s).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listTypeRegistrations({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListTypeRegistrationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listTypeRegistrations({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListTypeRegistrationsRequest](src/models/action-list-type-registrations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listTypeRegistrations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListTypeRegistrationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listTypeRegistrations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListTypeRegistrationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTypeVersions(request: Operations.ListTypeVersionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListTypeVersionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns summary information about the versions of an extension.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listTypeVersions({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListTypeVersionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.listTypeVersions({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListTypeVersionsRequest](src/models/action-list-type-versions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listTypeVersions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListTypeVersionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listTypeVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListTypeVersionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>publishType(request: Operations.PublishTypeRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PublishTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Publishes the specified extension to the CloudFormation registry as a public extension in this Region. Public extensions are available for use by all CloudFormation users. For more information about publishing extensions, see Publishing extensions to make them available for public use in the CloudFormation Command Line Interface (CLI) User Guide. To publish an extension, you must be registered as a publisher with CloudFormation. For more information, see RegisterPublisher.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.publishType({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PublishTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.publishType({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionPublishTypeRequest](src/models/action-publish-type-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.publishType(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PublishTypeError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.publishType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PublishTypeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>recordHandlerProgress(request: Operations.RecordHandlerProgressRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RecordHandlerProgressError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Reports progress of a resource handler to CloudFormation. Reserved for use by the CloudFormation CLI. Don't use this API in your code.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.recordHandlerProgress({
    body2: { bearerToken: "some example string", operationStatus: OperationStatusPending.Pending },
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RecordHandlerProgressError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .recordHandlerProgress({
    body2: { bearerToken: "some example string", operationStatus: OperationStatusPending.Pending },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionRecordHandlerProgressRequest](src/models/action-record-handler-progress-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.recordHandlerProgress(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RecordHandlerProgressError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.recordHandlerProgress(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RecordHandlerProgressError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerPublisher(request: Operations.RegisterPublisherRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RegisterPublisherError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Registers your account as a publisher of public extensions in the CloudFormation registry. Public extensions are available for use by all CloudFormation users. This publisher ID applies to your account in all Amazon Web Services Regions. For information about requirements for registering as a public extension publisher, see Prerequisite: Registering your account to publish CloudFormation extensions in the CloudFormation Command Line Interface (CLI) User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.registerPublisher({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RegisterPublisherError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.registerPublisher({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionRegisterPublisherRequest](src/models/action-register-publisher-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.registerPublisher(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RegisterPublisherError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.registerPublisher(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RegisterPublisherError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rollbackStack(request: Operations.RollbackStackRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RollbackStackError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

When specifying RollbackStack, you preserve the state of previously provisioned resources when an operation fails. You can check the status of the stack through the DescribeStacks operation. Rolls back the specified stack to the last known stable state from CREATE_FAILED or UPDATE_FAILED stack statuses. This operation will delete a stack if it doesn't contain a last known stable state. A last known stable state includes any status in a *_COMPLETE. This includes the following stack statuses. CREATE_COMPLETE UPDATE_COMPLETE UPDATE_ROLLBACK_COMPLETE IMPORT_COMPLETE IMPORT_ROLLBACK_COMPLETE

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.rollbackStack({ body2: { stackName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RollbackStackError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .rollbackStack({ body2: { stackName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionRollbackStackRequest](src/models/action-rollback-stack-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.rollbackStack(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RollbackStackError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.rollbackStack(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RollbackStackError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setStackPolicy(request: Operations.SetStackPolicyRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets a stack policy for a specified stack.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.setStackPolicy({ body2: { stackName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .setStackPolicy({ body2: { stackName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionSetStackPolicyRequest](src/models/action-set-stack-policy-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.setStackPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.setStackPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setTypeConfiguration(request: Operations.SetTypeConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SetTypeConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Specifies the configuration data for a CloudFormation extension, such as a resource or Hook, in the given account and Region. For more information, see Edit configuration data for extensions in your account in the CloudFormation User Guide. To view the current configuration data for an extension, refer to the ConfigurationSchema element of DescribeType. It's strongly recommended that you use dynamic references to restrict sensitive configuration definitions, such as third-party credentials. For more information, see Specify values stored in other services using dynamic references in the CloudFormation User Guide. For more information about setting the configuration data for resource types, see Defining the account-level configuration of an extension in the CloudFormation Command Line Interface (CLI) User Guide. For more information about setting the configuration data for Hooks, see the CloudFormation Hooks User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.setTypeConfiguration({ body2: { configuration: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SetTypeConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .setTypeConfiguration({ body2: { configuration: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionSetTypeConfigurationRequest](src/models/action-set-type-configuration-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.setTypeConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SetTypeConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.setTypeConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SetTypeConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setTypeDefaultVersion(request: Operations.SetTypeDefaultVersionRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SetTypeDefaultVersionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Specify the default version of an extension. The default version of an extension will be used in CloudFormation operations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.setTypeDefaultVersion({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SetTypeDefaultVersionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.setTypeDefaultVersion({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionSetTypeDefaultVersionRequest](src/models/action-set-type-default-version-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.setTypeDefaultVersion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SetTypeDefaultVersionError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.setTypeDefaultVersion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SetTypeDefaultVersionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>signalResource(request: Operations.SignalResourceRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends a signal to the specified resource with a success or failure status. You can use the SignalResource operation in conjunction with a creation policy or update policy. CloudFormation doesn't proceed with a stack creation or update until resources receive the required number of signals or the timeout period is exceeded. The SignalResource operation is useful in cases where you want to send signals from anywhere other than an Amazon EC2 instance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.signalResource({
    body2: {
      stackName: "some example string",
      logicalResourceId: "some example string",
      uniqueId: "some example string",
      status: StatusSuccess.Success,
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .signalResource({
    body2: {
      stackName: "some example string",
      logicalResourceId: "some example string",
      uniqueId: "some example string",
      status: StatusSuccess.Success,
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionSignalResourceRequest](src/models/action-signal-resource-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.signalResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.signalResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateTerminationProtection(request: Operations.UpdateTerminationProtectionRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates termination protection for the specified stack. If a user attempts to delete a stack with termination protection enabled, the operation fails and the stack remains unchanged. For more information, see Protect a CloudFormation stack from being deleted in the CloudFormation User Guide. For nested stacks, termination protection is set on the root stack and can't be changed directly on the nested stack.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateTerminationProtection({
    body2: { enableTerminationProtection: true, stackName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateTerminationProtection({
    body2: { enableTerminationProtection: true, stackName: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUpdateTerminationProtectionRequest](src/models/action-update-termination-protection-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateTerminationProtection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.updateTerminationProtection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ResourceScan

> Source: [ResourceScan](src/resources/resource-scan.ts)

<details>
<summary><code>describeResourceScan(request: ResourceScan.DescribeResourceScanRequest, options?: RequestOptions): ApiPromise&lt;undefined, ResourceScan.DescribeResourceScanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes details of a resource scan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resourceScan.describeResourceScan({ body2: { resourceScanId: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type ResourceScan.DescribeResourceScanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourceScan
  .describeResourceScan({ body2: { resourceScanId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeResourceScanRequest](src/models/action-describe-resource-scan-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourceScan.describeResourceScan(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ResourceScan.DescribeResourceScanError](src/resources/resource-scan.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourceScan.describeResourceScan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ResourceScan.DescribeResourceScanError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listResourceScans(request: ResourceScan.ListResourceScansRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the resource scans from newest to oldest. By default it will return up to 10 resource scans.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resourceScan.listResourceScans({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourceScan.listResourceScans({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListResourceScansRequest](src/models/action-list-resource-scans-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourceScan.listResourceScans(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.resourceScan.listResourceScans(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startResourceScan(request: ResourceScan.StartResourceScanRequest, options?: RequestOptions): ApiPromise&lt;undefined, ResourceScan.StartResourceScanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a scan of the resources in this account in this Region. You can the status of a scan using the ListResourceScans API action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resourceScan.startResourceScan({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type ResourceScan.StartResourceScanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resourceScan.startResourceScan({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionStartResourceScanRequest](src/models/action-start-resource-scan-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resourceScan.startResourceScan(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ResourceScan.StartResourceScanError](src/resources/resource-scan.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.resourceScan.startResourceScan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ResourceScan.StartResourceScanError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Resources

> Source: [Resources](src/resources/resources.ts)

<details>
<summary><code>describeStackResources(request: Resources.DescribeStackResourcesRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns Amazon Web Services resource descriptions for running and deleted stacks. If StackName is specified, all the associated resources that are part of the stack are returned. If PhysicalResourceId is specified, the associated resources of the stack that the resource belongs to are returned. Only the first 100 resources will be returned. If your stack has more resources than this, you should use ListStackResources instead. For deleted stacks, DescribeStackResources returns resource information for up to 90 days after the stack has been deleted. You must specify either StackName or PhysicalResourceId, but not both. In addition, you can specify LogicalResourceId to filter the returned result. For more information about resources, the LogicalResourceId and PhysicalResourceId, see the CloudFormation User Guide. A ValidationError is returned if you specify both StackName and PhysicalResourceId in the same request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resources.describeStackResources({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resources.describeStackResources({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeStackResourcesRequest](src/models/action-describe-stack-resources-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resources.describeStackResources(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.resources.describeStackResources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStackResources(request: Resources.ListStackResourcesRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns descriptions of all resources of the specified stack. For deleted stacks, ListStackResources returns resource information for up to 90 days after the stack has been deleted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.resources.listStackResources({ body2: { stackName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.resources
  .listStackResources({ body2: { stackName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListStackResourcesRequest](src/models/action-list-stack-resources-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.resources.listStackResources(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.resources.listStackResources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## StackInstanceApi

> Source: [StackInstanceApi](src/resources/stack-instance-api.ts)

<details>
<summary><code>createStackInstances(request: StackInstanceApi.CreateStackInstancesRequest, options?: RequestOptions): ApiPromise&lt;undefined, StackInstanceApi.CreateStackInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates stack instances for the specified accounts, within the specified Amazon Web Services Regions. A stack instance refers to a stack in a specific account and Region. You must specify at least one value for either Accounts or DeploymentTargets, and you must specify at least one value for Regions. The maximum number of organizational unit (OUs) supported by a CreateStackInstances operation is 50. If you need more than 50, consider the following options: Batch processing: If you don't want to expose your OU hierarchy, split up the operations into multiple calls with less than 50 OUs each. Parent OU strategy: If you don't mind exposing the OU hierarchy, target a parent OU that contains all desired child OUs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stackInstanceApi.createStackInstances({
    body2: { stackSetName: "some example string", regions: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type StackInstanceApi.CreateStackInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stackInstanceApi
  .createStackInstances({ body2: { stackSetName: "some example string", regions: ["some example string"] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateStackInstancesRequest](src/models/action-create-stack-instances-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stackInstanceApi.createStackInstances(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StackInstanceApi.CreateStackInstancesError](src/resources/stack-instance-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stackInstanceApi.createStackInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StackInstanceApi.CreateStackInstancesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteStackInstances(request: StackInstanceApi.DeleteStackInstancesRequest, options?: RequestOptions): ApiPromise&lt;undefined, StackInstanceApi.DeleteStackInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes stack instances for the specified accounts, in the specified Amazon Web Services Regions. The maximum number of organizational unit (OUs) supported by a DeleteStackInstances operation is 50. If you need more than 50, consider the following options: Batch processing: If you don't want to expose your OU hierarchy, split up the operations into multiple calls with less than 50 OUs each. Parent OU strategy: If you don't mind exposing the OU hierarchy, target a parent OU that contains all desired child OUs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stackInstanceApi.deleteStackInstances({
    body2: { stackSetName: "some example string", regions: ["some example string"], retainStacks: true },
  });
} catch (err) {
  // TODO: Handle 'err' of type StackInstanceApi.DeleteStackInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stackInstanceApi
  .deleteStackInstances({
    body2: { stackSetName: "some example string", regions: ["some example string"], retainStacks: true },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteStackInstancesRequest](src/models/action-delete-stack-instances-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stackInstanceApi.deleteStackInstances(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StackInstanceApi.DeleteStackInstancesError](src/resources/stack-instance-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stackInstanceApi.deleteStackInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StackInstanceApi.DeleteStackInstancesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeStackInstance(request: StackInstanceApi.DescribeStackInstanceRequest, options?: RequestOptions): ApiPromise&lt;undefined, StackInstanceApi.DescribeStackInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the stack instance that's associated with the specified StackSet, Amazon Web Services account, and Amazon Web Services Region. For a list of stack instances that are associated with a specific StackSet, use ListStackInstances.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stackInstanceApi.describeStackInstance({
    body2: {
      stackSetName: "some example string",
      stackInstanceAccount: "some example string",
      stackInstanceRegion: "some example string",
    },
  });
} catch (err) {
  // TODO: Handle 'err' of type StackInstanceApi.DescribeStackInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stackInstanceApi
  .describeStackInstance({
    body2: {
      stackSetName: "some example string",
      stackInstanceAccount: "some example string",
      stackInstanceRegion: "some example string",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeStackInstanceRequest](src/models/action-describe-stack-instance-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stackInstanceApi.describeStackInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StackInstanceApi.DescribeStackInstanceError](src/resources/stack-instance-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stackInstanceApi.describeStackInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StackInstanceApi.DescribeStackInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStackInstances(request: StackInstanceApi.ListStackInstancesRequest, options?: RequestOptions): ApiPromise&lt;undefined, StackInstanceApi.ListStackInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns summary information about stack instances that are associated with the specified StackSet. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region, or that have a specific status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stackInstanceApi.listStackInstances({ body2: { stackSetName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type StackInstanceApi.ListStackInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stackInstanceApi
  .listStackInstances({ body2: { stackSetName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListStackInstancesRequest](src/models/action-list-stack-instances-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stackInstanceApi.listStackInstances(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StackInstanceApi.ListStackInstancesError](src/resources/stack-instance-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stackInstanceApi.listStackInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StackInstanceApi.ListStackInstancesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateStackInstances(request: StackInstanceApi.UpdateStackInstancesRequest, options?: RequestOptions): ApiPromise&lt;undefined, StackInstanceApi.UpdateStackInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the parameter values for stack instances for the specified accounts, within the specified Amazon Web Services Regions. A stack instance refers to a stack in a specific account and Region. You can only update stack instances in Amazon Web Services Regions and accounts where they already exist; to create additional stack instances, use CreateStackInstances. During StackSet updates, any parameters overridden for a stack instance aren't updated, but retain their overridden value. You can only update the parameter values that are specified in the StackSet. To add or delete a parameter itself, use UpdateStackSet to update the StackSet template. If you add a parameter to a template, before you can override the parameter value specified in the StackSet you must first use UpdateStackSet to update all stack instances with the updated template and parameter value specified in the StackSet. Once a stack instance has been updated with the new parameter, you can then override the parameter value using UpdateStackInstances. The maximum number of organizational unit (OUs) supported by a UpdateStackInstances operation is 50. If you need more than 50, consider the following options: Batch pr

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stackInstanceApi.updateStackInstances({
    body2: { stackSetName: "some example string", regions: ["some example string"] },
  });
} catch (err) {
  // TODO: Handle 'err' of type StackInstanceApi.UpdateStackInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stackInstanceApi
  .updateStackInstances({ body2: { stackSetName: "some example string", regions: ["some example string"] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUpdateStackInstancesRequest](src/models/action-update-stack-instances-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stackInstanceApi.updateStackInstances(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StackInstanceApi.UpdateStackInstancesError](src/resources/stack-instance-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stackInstanceApi.updateStackInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StackInstanceApi.UpdateStackInstancesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## StackRefactor

> Source: [StackRefactor](src/resources/stack-refactor.ts)

<details>
<summary><code>createStackRefactor(request: StackRefactor.CreateStackRefactorRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a refactor across multiple stacks, with the list of stacks and resources that are affected.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stackRefactor.createStackRefactor({ body2: { stackDefinitions: [{}] } });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stackRefactor
  .createStackRefactor({ body2: { stackDefinitions: [{}] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateStackRefactorRequest](src/models/action-create-stack-refactor-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stackRefactor.createStackRefactor(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.stackRefactor.createStackRefactor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeStackRefactor(request: StackRefactor.DescribeStackRefactorRequest, options?: RequestOptions): ApiPromise&lt;undefined, StackRefactor.DescribeStackRefactorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the stack refactor status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stackRefactor.describeStackRefactor({ body2: { stackRefactorId: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type StackRefactor.DescribeStackRefactorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stackRefactor
  .describeStackRefactor({ body2: { stackRefactorId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeStackRefactorRequest](src/models/action-describe-stack-refactor-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stackRefactor.describeStackRefactor(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StackRefactor.DescribeStackRefactorError](src/resources/stack-refactor.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stackRefactor.describeStackRefactor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StackRefactor.DescribeStackRefactorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>executeStackRefactor(request: StackRefactor.ExecuteStackRefactorRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Executes the stack refactor operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stackRefactor.executeStackRefactor({ body2: { stackRefactorId: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stackRefactor
  .executeStackRefactor({ body2: { stackRefactorId: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionExecuteStackRefactorRequest](src/models/action-execute-stack-refactor-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stackRefactor.executeStackRefactor(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.stackRefactor.executeStackRefactor(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStackRefactors(request: StackRefactor.ListStackRefactorsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all account stack refactor operations and their statuses.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stackRefactor.listStackRefactors({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stackRefactor.listStackRefactors({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListStackRefactorsRequest](src/models/action-list-stack-refactors-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stackRefactor.listStackRefactors(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.stackRefactor.listStackRefactors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## StackSetApi

> Source: [StackSetApi](src/resources/stack-set-api.ts)

<details>
<summary><code>createStackSet(request: StackSetApi.CreateStackSetRequest, options?: RequestOptions): ApiPromise&lt;undefined, StackSetApi.CreateStackSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a StackSet.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stackSetApi.createStackSet({ body2: { stackSetName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type StackSetApi.CreateStackSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stackSetApi
  .createStackSet({ body2: { stackSetName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateStackSetRequest](src/models/action-create-stack-set-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stackSetApi.createStackSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StackSetApi.CreateStackSetError](src/resources/stack-set-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stackSetApi.createStackSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StackSetApi.CreateStackSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteStackSet(request: StackSetApi.DeleteStackSetRequest, options?: RequestOptions): ApiPromise&lt;undefined, StackSetApi.DeleteStackSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a StackSet. Before you can delete a StackSet, all its member stack instances must be deleted. For more information about how to complete this, see DeleteStackInstances.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stackSetApi.deleteStackSet({ body2: { stackSetName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type StackSetApi.DeleteStackSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stackSetApi
  .deleteStackSet({ body2: { stackSetName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteStackSetRequest](src/models/action-delete-stack-set-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stackSetApi.deleteStackSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StackSetApi.DeleteStackSetError](src/resources/stack-set-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stackSetApi.deleteStackSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StackSetApi.DeleteStackSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeStackSet(request: StackSetApi.DescribeStackSetRequest, options?: RequestOptions): ApiPromise&lt;undefined, StackSetApi.DescribeStackSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the description of the specified StackSet. This API provides strongly consistent reads meaning it will always return the most up-to-date data.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stackSetApi.describeStackSet({ body2: { stackSetName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type StackSetApi.DescribeStackSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stackSetApi
  .describeStackSet({ body2: { stackSetName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeStackSetRequest](src/models/action-describe-stack-set-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stackSetApi.describeStackSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StackSetApi.DescribeStackSetError](src/resources/stack-set-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stackSetApi.describeStackSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StackSetApi.DescribeStackSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStackSets(request: StackSetApi.ListStackSetsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns summary information about StackSets that are associated with the user. This API provides strongly consistent reads meaning it will always return the most up-to-date data. [Self-managed permissions] If you set the CallAs parameter to SELF while signed in to your Amazon Web Services account, ListStackSets returns all self-managed StackSets in your Amazon Web Services account. [Service-managed permissions] If you set the CallAs parameter to SELF while signed in to the organization's management account, ListStackSets returns all StackSets in the management account. [Service-managed permissions] If you set the CallAs parameter to DELEGATED_ADMIN while signed in to your member account, ListStackSets returns all StackSets with service-managed permissions in the management account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stackSetApi.listStackSets({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stackSetApi.listStackSets({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListStackSetsRequest](src/models/action-list-stack-sets-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stackSetApi.listStackSets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.stackSetApi.listStackSets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateStackSet(request: StackSetApi.UpdateStackSetRequest, options?: RequestOptions): ApiPromise&lt;undefined, StackSetApi.UpdateStackSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the StackSet and associated stack instances in the specified accounts and Amazon Web Services Regions. Even if the StackSet operation created by updating the StackSet fails (completely or partially, below or above a specified failure tolerance), the StackSet is updated with your changes. Subsequent CreateStackInstances calls on the specified StackSet use the updated StackSet. The maximum number of organizational unit (OUs) supported by a UpdateStackSet operation is 50. If you need more than 50, consider the following options: Batch processing: If you don't want to expose your OU hierarchy, split up the operations into multiple calls with less than 50 OUs each. Parent OU strategy: If you don't mind exposing the OU hierarchy, target a parent OU that contains all desired child OUs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stackSetApi.updateStackSet({ body2: { stackSetName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type StackSetApi.UpdateStackSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stackSetApi
  .updateStackSet({ body2: { stackSetName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUpdateStackSetRequest](src/models/action-update-stack-set-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stackSetApi.updateStackSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StackSetApi.UpdateStackSetError](src/resources/stack-set-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stackSetApi.updateStackSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StackSetApi.UpdateStackSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## StackSetOperationApi

> Source: [StackSetOperationApi](src/resources/stack-set-operation-api.ts)

<details>
<summary><code>describeStackSetOperation(request: StackSetOperationApi.DescribeStackSetOperationRequest, options?: RequestOptions): ApiPromise&lt;undefined, StackSetOperationApi.DescribeStackSetOperationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the description of the specified StackSet operation. This API provides strongly consistent reads meaning it will always return the most up-to-date data.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stackSetOperationApi.describeStackSetOperation({
    body2: { stackSetName: "some example string", operationId: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type StackSetOperationApi.DescribeStackSetOperationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stackSetOperationApi
  .describeStackSetOperation({
    body2: { stackSetName: "some example string", operationId: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeStackSetOperationRequest](src/models/action-describe-stack-set-operation-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stackSetOperationApi.describeStackSetOperation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StackSetOperationApi.DescribeStackSetOperationError](src/resources/stack-set-operation-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stackSetOperationApi.describeStackSetOperation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StackSetOperationApi.DescribeStackSetOperationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStackSetOperations(request: StackSetOperationApi.ListStackSetOperationsRequest, options?: RequestOptions): ApiPromise&lt;undefined, StackSetOperationApi.ListStackSetOperationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns summary information about operations performed on a StackSet. This API provides eventually consistent reads meaning it may take some time but will eventually return the most up-to-date data.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stackSetOperationApi.listStackSetOperations({
    body2: { stackSetName: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type StackSetOperationApi.ListStackSetOperationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stackSetOperationApi
  .listStackSetOperations({ body2: { stackSetName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListStackSetOperationsRequest](src/models/action-list-stack-set-operations-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stackSetOperationApi.listStackSetOperations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StackSetOperationApi.ListStackSetOperationsError](src/resources/stack-set-operation-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stackSetOperationApi.listStackSetOperations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StackSetOperationApi.ListStackSetOperationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopStackSetOperation(request: StackSetOperationApi.StopStackSetOperationRequest, options?: RequestOptions): ApiPromise&lt;undefined, StackSetOperationApi.StopStackSetOperationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops an in-progress operation on a StackSet and its associated stack instances. StackSets will cancel all the unstarted stack instance deployments and wait for those are in-progress to complete.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stackSetOperationApi.stopStackSetOperation({
    body2: { stackSetName: "some example string", operationId: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type StackSetOperationApi.StopStackSetOperationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stackSetOperationApi
  .stopStackSetOperation({
    body2: { stackSetName: "some example string", operationId: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionStopStackSetOperationRequest](src/models/action-stop-stack-set-operation-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stackSetOperationApi.stopStackSetOperation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[StackSetOperationApi.StopStackSetOperationError](src/resources/stack-set-operation-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stackSetOperationApi.stopStackSetOperation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, StackSetOperationApi.StopStackSetOperationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Stacks

> Source: [Stacks](src/resources/stacks.ts)

<details>
<summary><code>createStack(request: Stacks.CreateStackRequest, options?: RequestOptions): ApiPromise&lt;undefined, Stacks.CreateStackError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a stack as specified in the template. After the call completes successfully, the stack creation starts. You can check the status of the stack through the DescribeStacks operation. For more information about creating a stack and monitoring stack progress, see Managing Amazon Web Services resources as a single unit with CloudFormation stacks in the CloudFormation User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stacks.createStack({ body2: { stackName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Stacks.CreateStackError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stacks.createStack({ body2: { stackName: "some example string" } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionCreateStackRequest](src/models/action-create-stack-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stacks.createStack(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Stacks.CreateStackError](src/resources/stacks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stacks.createStack(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Stacks.CreateStackError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteStack(request: Stacks.DeleteStackRequest, options?: RequestOptions): ApiPromise&lt;undefined, Stacks.DeleteStackError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a specified stack. Once the call completes successfully, stack deletion starts. Deleted stacks don't show up in the DescribeStacks operation if the deletion has been completed successfully. For more information about deleting a stack, see Delete a stack from the CloudFormation console in the CloudFormation User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stacks.deleteStack({ body2: { stackName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Stacks.DeleteStackError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stacks.deleteStack({ body2: { stackName: "some example string" } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeleteStackRequest](src/models/action-delete-stack-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stacks.deleteStack(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Stacks.DeleteStackError](src/resources/stacks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stacks.deleteStack(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Stacks.DeleteStackError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeStacks(request: Stacks.DescribeStacksRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the description for the specified stack; if no stack name was specified, then it returns the description for all the stacks created. For more information about a stack's event history, see Understand CloudFormation stack creation events in the CloudFormation User Guide. If the stack doesn't exist, a ValidationError is returned.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stacks.describeStacks({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stacks.describeStacks({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeStacksRequest](src/models/action-describe-stacks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stacks.describeStacks(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.stacks.describeStacks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>importStacksToStackSet(request: Stacks.ImportStacksToStackSetRequest, options?: RequestOptions): ApiPromise&lt;undefined, Stacks.ImportStacksToStackSetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Import existing stacks into a new StackSets. Use the stack import operation to import up to 10 stacks into a new StackSet in the same account as the source stack or in a different administrator account and Region, by specifying the stack ID of the stack you intend to import.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stacks.importStacksToStackSet({ body2: { stackSetName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Stacks.ImportStacksToStackSetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stacks
  .importStacksToStackSet({ body2: { stackSetName: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionImportStacksToStackSetRequest](src/models/action-import-stacks-to-stack-set-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stacks.importStacksToStackSet(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Stacks.ImportStacksToStackSetError](src/resources/stacks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stacks.importStacksToStackSet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Stacks.ImportStacksToStackSetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listStacks(request: Stacks.ListStacksRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the summary information for stacks whose status matches the specified StackStatusFilter. Summary information for stacks that have been deleted is kept for 90 days after the stack is deleted. If no StackStatusFilter is specified, summary information for all stacks is returned (including existing stacks and stacks that have been deleted).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stacks.listStacks({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stacks.listStacks({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListStacksRequest](src/models/action-list-stacks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stacks.listStacks(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.stacks.listStacks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateStack(request: Stacks.UpdateStackRequest, options?: RequestOptions): ApiPromise&lt;undefined, Stacks.UpdateStackError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a stack as specified in the template. After the call completes successfully, the stack update starts. You can check the status of the stack through the DescribeStacks action. To get a copy of the template for an existing stack, you can use the GetTemplate action. For more information about updating a stack and monitoring the progress of the update, see Managing Amazon Web Services resources as a single unit with CloudFormation stacks in the CloudFormation User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.stacks.updateStack({ body2: { stackName: "some example string" } });
} catch (err) {
  // TODO: Handle 'err' of type Stacks.UpdateStackError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.stacks.updateStack({ body2: { stackName: "some example string" } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionUpdateStackRequest](src/models/action-update-stack-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.stacks.updateStack(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Stacks.UpdateStackError](src/resources/stacks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.stacks.updateStack(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Stacks.UpdateStackError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Templates

> Source: [Templates](src/resources/templates.ts)

<details>
<summary><code>getTemplate(request: Templates.GetTemplateRequest, options?: RequestOptions): ApiPromise&lt;undefined, Templates.GetTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the template body for a specified stack. You can get the template for running or deleted stacks. For deleted stacks, GetTemplate returns the template for up to 90 days after the stack has been deleted. If the template doesn't exist, a ValidationError is returned.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.templates.getTemplate({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Templates.GetTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates.getTemplate({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetTemplateRequest](src/models/action-get-template-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.getTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Templates.GetTemplateError](src/resources/templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.templates.getTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Templates.GetTemplateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTemplateSummary2(request: Templates.GetTemplateSummary2Request, options?: RequestOptions): ApiPromise&lt;undefined, Templates.GetTemplateSummary2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a new or existing template. The GetTemplateSummary action is useful for viewing parameter information, such as default parameter values and parameter types, before you create or update a stack or StackSet. You can use the GetTemplateSummary action when you submit a template, or you can get template information for a StackSet, or a running or deleted stack. For deleted stacks, GetTemplateSummary returns the template information for up to 90 days after the stack has been deleted. If the template doesn't exist, a ValidationError is returned.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.templates.getTemplateSummary2({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type Templates.GetTemplateSummary2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates.getTemplateSummary2({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionGetTemplateSummaryRequest](src/models/action-get-template-summary-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.getTemplateSummary2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Templates.GetTemplateSummary2Error](src/resources/templates.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.templates.getTemplateSummary2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Templates.GetTemplateSummary2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>validateTemplate(request: Templates.ValidateTemplateRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Validates a specified template. CloudFormation first checks if the template is valid JSON. If it isn't, CloudFormation checks if the template is valid YAML. If both these checks fail, CloudFormation returns a template validation error.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.templates.validateTemplate({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.templates.validateTemplate({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionValidateTemplateRequest](src/models/action-validate-template-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.templates.validateTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.templates.validateTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TypeApi

> Source: [TypeApi](src/resources/type-api.ts)

<details>
<summary><code>deregisterType(request: TypeApi.DeregisterTypeRequest, options?: RequestOptions): ApiPromise&lt;undefined, TypeApi.DeregisterTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Marks an extension or extension version as DEPRECATED in the CloudFormation registry, removing it from active use. Deprecated extensions or extension versions cannot be used in CloudFormation operations. To deregister an entire extension, you must individually deregister all active versions of that extension. If an extension has only a single active version, deregistering that version results in the extension itself being deregistered and marked as deprecated in the registry. You can't deregister the default version of an extension if there are other active version of that extension. If you do deregister the default version of an extension, the extension type itself is deregistered as well and marked as deprecated. To view the deprecation status of an extension or extension version, use DescribeType. For more information, see Remove third-party private extensions from your account in the CloudFormation User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.typeApi.deregisterType({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type TypeApi.DeregisterTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.typeApi.deregisterType({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDeregisterTypeRequest](src/models/action-deregister-type-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.typeApi.deregisterType(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TypeApi.DeregisterTypeError](src/resources/type-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.typeApi.deregisterType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TypeApi.DeregisterTypeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeType(request: TypeApi.DescribeTypeRequest, options?: RequestOptions): ApiPromise&lt;undefined, TypeApi.DescribeTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns detailed information about an extension from the CloudFormation registry in your current account and Region. If you specify a VersionId, DescribeType returns information about that specific extension version. Otherwise, it returns information about the default extension version. For more information, see Edit configuration data for extensions in your account in the CloudFormation User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.typeApi.describeType({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type TypeApi.DescribeTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.typeApi.describeType({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionDescribeTypeRequest](src/models/action-describe-type-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.typeApi.describeType(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TypeApi.DescribeTypeError](src/resources/type-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.typeApi.describeType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TypeApi.DescribeTypeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTypes(request: TypeApi.ListTypesRequest, options?: RequestOptions): ApiPromise&lt;undefined, TypeApi.ListTypesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns summary information about all extensions, including your private resource types, modules, and Hooks as well as all public extensions from Amazon Web Services and third-party publishers.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.typeApi.listTypes({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type TypeApi.ListTypesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.typeApi.listTypes({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionListTypesRequest](src/models/action-list-types-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.typeApi.listTypes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TypeApi.ListTypesError](src/resources/type-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.typeApi.listTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TypeApi.ListTypesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerType(request: TypeApi.RegisterTypeRequest, options?: RequestOptions): ApiPromise&lt;undefined, TypeApi.RegisterTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Registers an extension with the CloudFormation service. Registering an extension makes it available for use in CloudFormation templates in your Amazon Web Services account, and includes: Validating the extension schema. Determining which handlers, if any, have been specified for the extension. Making the extension available for use in your account. For more information about how to develop extensions and ready them for registration, see Creating resource types using the CloudFormation CLI in the CloudFormation Command Line Interface (CLI) User Guide. You can have a maximum of 50 resource extension versions registered at a time. This maximum is per account and per Region. Use DeregisterType to deregister specific extension versions if necessary. Once you have initiated a registration request using RegisterType, you can use DescribeTypeRegistration to monitor the progress of the registration request. Once you have registered a private extension in your account and Region, use SetTypeConfiguration to specify configuration properties for the extension. For more information, see Edit configuration data for extensions in your account in the CloudFormation User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.typeApi.registerType({
    body2: { typeName: "some example string", schemaHandlerPackage: "some example string" },
  });
} catch (err) {
  // TODO: Handle 'err' of type TypeApi.RegisterTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.typeApi
  .registerType({ body2: { typeName: "some example string", schemaHandlerPackage: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionRegisterTypeRequest](src/models/action-register-type-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.typeApi.registerType(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TypeApi.RegisterTypeError](src/resources/type-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.typeApi.registerType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TypeApi.RegisterTypeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>testType(request: TypeApi.TestTypeRequest, options?: RequestOptions): ApiPromise&lt;undefined, TypeApi.TestTypeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Tests a registered extension to make sure it meets all necessary requirements for being published in the CloudFormation registry. For resource types, this includes passing all contracts tests defined for the type. For modules, this includes determining if the module's model meets all necessary requirements. For more information, see Testing your public extension before publishing in the CloudFormation Command Line Interface (CLI) User Guide. If you don't specify a version, CloudFormation uses the default version of the extension in your account and Region for testing. To perform testing, CloudFormation assumes the execution role specified when the type was registered. For more information, see RegisterType. Once you've initiated testing on an extension using TestType, you can pass the returned TypeVersionArn into DescribeType to monitor the current test status and test status description for the extension. An extension must have a test status of PASSED before it can be published. For more information, see Publishing extensions to make them available for public use in the CloudFormation Command Line Interface (CLI) User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.typeApi.testType({ body2: {} });
} catch (err) {
  // TODO: Handle 'err' of type TypeApi.TestTypeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.typeApi.testType({ body2: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body2</code> | <code>[ActionTestTypeRequest](src/models/action-test-type-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.typeApi.testType(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[TypeApi.TestTypeError](src/resources/type-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.typeApi.testType(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, TypeApi.TestTypeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonCloudformationError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

