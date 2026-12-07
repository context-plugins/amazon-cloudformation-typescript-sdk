import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { capabilitySchema, type Capability } from "./capability.js";
import { templateParameterSchema, type TemplateParameter } from "./template-parameter.js";

export type ValidateTemplateOutput = {
  /** A list of TemplateParameter structures. */
  parameters?: TemplateParameter[];
  /** The description found within the template. */
  description?: string;
  /**
   * The capabilities found within the template. If your template contains IAM resources, you must
   * specify the CAPABILITY_IAM or CAPABILITY_NAMED_IAM value for this parameter when you use the
   * CreateStack or UpdateStack actions with your template; otherwise, those actions return an
   * InsufficientCapabilities error. For more information, see Acknowledging IAM resources in
   * CloudFormation templates.
   */
  capabilities?: Capability[];
  /** The list of resources that generated the values in the Capabilities response element. */
  capabilitiesReason?: string;
  /** A list of the transforms that are declared in the template. */
  declaredTransforms?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validateTemplateOutputSchema: Schema<ValidateTemplateOutput> = s.object<ValidateTemplateOutput>(
  {
    parameters: s.optional(s.array(s.lazy(() => templateParameterSchema))),
    description: s.optional(s.string()),
    capabilities: s.optional(s.array(s.lazy(() => capabilitySchema))),
    capabilitiesReason: s.optional(s.string()),
    declaredTransforms: s.optional(s.array(s.string())),
    _keysMap: {
      parameters: "Parameters",
      description: "Description",
      capabilities: "Capabilities",
      capabilitiesReason: "CapabilitiesReason",
      declaredTransforms: "DeclaredTransforms",
    },
  },
  { additionalProperties: s.json() },
);
