import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  actionStackRefactorActionSchema,
  type ActionStackRefactorAction,
} from "./action-stack-refactor-action.js";
import { detectionSchema, type Detection } from "./detection.js";
import { entitySchema, type Entity } from "./entity.js";
import { resourceMappingSchema, type ResourceMapping } from "./resource-mapping.js";
import { tagSchema, type Tag } from "./tag.js";

export type StackRefactorAction = {
  /** The action that CloudFormation takes on the stack. */
  action?: ActionStackRefactorAction;
  /**
   * The type that will be evaluated in the StackRefactorAction. The following are potential Entity
   * types: Stack Resource
   */
  entity?: Entity;
  /** The name or unique identifier associated with the physical instance of the resource. */
  physicalResourceId?: string;
  /**
   * A key-value pair that identifies the target resource. The key is an identifier property (for
   * example, BucketName for AWS::S3::Bucket resources) and the value is the actual property value
   * (for example, MyS3Bucket).
   */
  resourceIdentifier?: string;
  /** A description to help you identify the refactor. */
  description?: string;
  /**
   * The detection type is one of the following: Auto: CloudFormation figured out the mapping on its
   * own. Manual: The customer provided the mapping in the ResourceMapping parameter.
   */
  detection?: Detection;
  /** The description of the detection type. */
  detectionReason?: string;
  /** Assigns one or more tags to specified resources. */
  tagResources?: Tag[];
  /** Removes one or more tags to specified resources. */
  untagResources?: string[];
  resourceMapping?: ResourceMapping;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stackRefactorActionSchema: Schema<StackRefactorAction> = s.object<StackRefactorAction>(
  {
    action: s.optional(s.lazy(() => actionStackRefactorActionSchema)),
    entity: s.optional(s.lazy(() => entitySchema)),
    physicalResourceId: s.optional(s.string()),
    resourceIdentifier: s.optional(s.string()),
    description: s.optional(s.string()),
    detection: s.optional(s.lazy(() => detectionSchema)),
    detectionReason: s.optional(s.string()),
    tagResources: s.optional(s.array(s.lazy(() => tagSchema))),
    untagResources: s.optional(s.array(s.string())),
    resourceMapping: s.optional(s.lazy(() => resourceMappingSchema)),
    _keysMap: {
      action: "Action",
      entity: "Entity",
      physicalResourceId: "PhysicalResourceId",
      resourceIdentifier: "ResourceIdentifier",
      description: "Description",
      detection: "Detection",
      detectionReason: "DetectionReason",
      tagResources: "TagResources",
      untagResources: "UntagResources",
      resourceMapping: "ResourceMapping",
    },
  },
  { additionalProperties: s.json() },
);
