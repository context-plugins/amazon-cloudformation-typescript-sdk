import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Indicates whether CloudFormation can determine the target value, and whether the target value
 * will change before you execute a change set. For Static evaluations, CloudFormation can determine
 * that the target value will change, and its value. For example, if you directly modify the
 * InstanceType property of an EC2 instance, CloudFormation knows that this property value will
 * change, and its value, so this is a Static evaluation. For Dynamic evaluations, can't determine
 * the target value because it depends on the result of an intrinsic function, such as a Ref or
 * Fn::GetAtt intrinsic function, when
 */
export const Evaluation = {
  Static: "Static",
  Dynamic: "Dynamic",
} as const;
export type Evaluation = (typeof Evaluation)[keyof typeof Evaluation] | (string & {});

export const evaluationSchema: EnumSchema<Evaluation> = s.enumOf<Evaluation>(Evaluation);
