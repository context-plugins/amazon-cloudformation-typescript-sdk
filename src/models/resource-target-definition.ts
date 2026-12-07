import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { afterValueFromSchema, type AfterValueFrom } from "./after-value-from.js";
import { attributeChangeTypeSchema, type AttributeChangeType } from "./attribute-change-type.js";
import { attributeSchema, type Attribute } from "./attribute.js";
import { beforeValueFromSchema, type BeforeValueFrom } from "./before-value-from.js";
import { liveResourceDriftSchema, type LiveResourceDrift } from "./live-resource-drift.js";
import { requiresRecreationSchema, type RequiresRecreation } from "./requires-recreation.js";

export type ResourceTargetDefinition = {
  /**
   * Indicates which resource attribute is triggering this update, such as a change in the resource
   * attribute's Metadata, Properties, or Tags.
   */
  attribute?: Attribute;
  /**
   * If the Attribute value is Properties, the name of the property. For all other attributes, the
   * value is null.
   */
  name?: string;
  /**
   * If the Attribute value is Properties, indicates whether a change to this property causes the
   * resource to be recreated. The value can be Never, Always, or Conditionally. To determine the
   * conditions for a Conditionally recreation, see the update behavior for that property in the
   * Amazon Web Services resource and property types reference in the CloudFormation User Guide.
   */
  requiresRecreation?: RequiresRecreation;
  /** The property path of the property. */
  path?: string;
  /** The value of the property before the change is executed. Large values can be truncated. */
  beforeValue?: string;
  /** The value of the property after the change is executed. Large values can be truncated. */
  afterValue?: string;
  /**
   * Indicates the source of the before value. Valid values: ACTUAL_STATE – The before value
   * represents current actual state. PREVIOUS_DEPLOYMENT_STATE – The before value represents the
   * previous CloudFormation deployment state. Only present for drift-aware change sets.
   */
  beforeValueFrom?: BeforeValueFrom;
  /**
   * Indicates the source of the after value. Valid value: TEMPLATE – The after value comes from the
   * new template. Only present for drift-aware change sets.
   */
  afterValueFrom?: AfterValueFrom;
  drift?: LiveResourceDrift;
  /**
   * The type of change to be made to the property if the change is executed. Add The item will be
   * added. Remove The item will be removed. Modify The item will be modified. SyncWithActual The
   * drift status of this item will be reset but the item will not be modified.
   */
  attributeChangeType?: AttributeChangeType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceTargetDefinitionSchema: Schema<ResourceTargetDefinition> =
  s.object<ResourceTargetDefinition>(
    {
      attribute: s.optional(s.lazy(() => attributeSchema)),
      name: s.optional(s.string()),
      requiresRecreation: s.optional(s.lazy(() => requiresRecreationSchema)),
      path: s.optional(s.string()),
      beforeValue: s.optional(s.string()),
      afterValue: s.optional(s.string()),
      beforeValueFrom: s.optional(s.lazy(() => beforeValueFromSchema)),
      afterValueFrom: s.optional(s.lazy(() => afterValueFromSchema)),
      drift: s.optional(s.lazy(() => liveResourceDriftSchema)),
      attributeChangeType: s.optional(s.lazy(() => attributeChangeTypeSchema)),
      _keysMap: {
        attribute: "Attribute",
        name: "Name",
        requiresRecreation: "RequiresRecreation",
        path: "Path",
        beforeValue: "BeforeValue",
        afterValue: "AfterValue",
        beforeValueFrom: "BeforeValueFrom",
        afterValueFrom: "AfterValueFrom",
        drift: "Drift",
        attributeChangeType: "AttributeChangeType",
      },
    },
    { additionalProperties: s.json() },
  );
