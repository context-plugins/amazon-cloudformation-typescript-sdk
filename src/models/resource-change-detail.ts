import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { changeSourceSchema, type ChangeSource } from "./change-source.js";
import { evaluationSchema, type Evaluation } from "./evaluation.js";
import {
  resourceTargetDefinitionSchema,
  type ResourceTargetDefinition,
} from "./resource-target-definition.js";

export type ResourceChangeDetail = {
  target?: ResourceTargetDefinition;
  /**
   * Indicates whether CloudFormation can determine the target value, and whether the target value
   * will change before you execute a change set. For Static evaluations, CloudFormation can
   * determine that the target value will change, and its value. For example, if you directly modify
   * the InstanceType property of an EC2 instance, CloudFormation knows that this property value
   * will change, and its value, so this is a Static evaluation. For Dynamic evaluations, can't
   * determine the target value because it depends on the result of an intrinsic function, such as a
   * Ref or Fn::GetAtt intrinsic function, when
   */
  evaluation?: Evaluation;
  /**
   * The group to which the CausingEntity value belongs. There are five entity groups:
   * ResourceReference entities are Ref intrinsic functions that refer to resources in the template,
   * such as { "Ref" : "MyEC2InstanceResource" }. ParameterReference entities are Ref intrinsic
   * functions that get template parameter values, such as { "Ref" : "MyPasswordParameter" }.
   * ResourceAttribute entities are Fn::GetAtt intrinsic functions that get resource attribute
   * values, such as { "Fn::GetAtt" : [ "MyEC2InstanceResource", "PublicDnsName" ] }.
   * DirectModification entities are changes that are made directly to the t
   */
  changeSource?: ChangeSource;
  /**
   * The identity of the entity that triggered this change. This entity is a member of the group
   * that's specified by the ChangeSource field. For example, if you modified the value of the
   * KeyPairName parameter, the CausingEntity is the name of the parameter (KeyPairName). If the
   * ChangeSource value is DirectModification, no value is given for CausingEntity.
   */
  causingEntity?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceChangeDetailSchema: Schema<ResourceChangeDetail> = s.object<ResourceChangeDetail>(
  {
    target: s.optional(s.lazy(() => resourceTargetDefinitionSchema)),
    evaluation: s.optional(s.lazy(() => evaluationSchema)),
    changeSource: s.optional(s.lazy(() => changeSourceSchema)),
    causingEntity: s.optional(s.string()),
    _keysMap: {
      target: "Target",
      evaluation: "Evaluation",
      changeSource: "ChangeSource",
      causingEntity: "CausingEntity",
    },
  },
  { additionalProperties: s.json() },
);
