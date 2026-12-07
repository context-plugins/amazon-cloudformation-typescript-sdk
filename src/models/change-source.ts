import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The group to which the CausingEntity value belongs. There are five entity groups:
 * ResourceReference entities are Ref intrinsic functions that refer to resources in the template,
 * such as { "Ref" : "MyEC2InstanceResource" }. ParameterReference entities are Ref intrinsic
 * functions that get template parameter values, such as { "Ref" : "MyPasswordParameter" }.
 * ResourceAttribute entities are Fn::GetAtt intrinsic functions that get resource attribute values,
 * such as { "Fn::GetAtt" : [ "MyEC2InstanceResource", "PublicDnsName" ] }. DirectModification
 * entities are changes that are made directly to the t
 */
export const ChangeSource = {
  ResourceReference: "ResourceReference",
  ParameterReference: "ParameterReference",
  ResourceAttribute: "ResourceAttribute",
  DirectModification: "DirectModification",
  Automatic: "Automatic",
  NoModification: "NoModification",
} as const;
export type ChangeSource = (typeof ChangeSource)[keyof typeof ChangeSource] | (string & {});

export const changeSourceSchema: EnumSchema<ChangeSource> = s.enumOf<ChangeSource>(ChangeSource);
