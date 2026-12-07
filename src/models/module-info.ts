import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModuleInfo = {
  /**
   * A concatenated list of the module type or types that contains the resource. Module types are
   * listed starting with the inner-most nested module, and separated by /. In the following
   * example, the resource was created from a module of type AWS::First::Example::MODULE, that's
   * nested inside a parent module of type AWS::Second::Example::MODULE.
   * AWS::First::Example::MODULE/AWS::Second::Example::MODULE
   */
  typeHierarchy?: string;
  /**
   * A concatenated list of the logical IDs of the module or modules that contains the resource.
   * Modules are listed starting with the inner-most nested module, and separated by /. In the
   * following example, the resource was created from a module, moduleA, that's nested inside a
   * parent module, moduleB. moduleA/moduleB For more information, see Reference module resources in
   * CloudFormation templates in the CloudFormation User Guide.
   */
  logicalIdHierarchy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const moduleInfoSchema: Schema<ModuleInfo> = s.object<ModuleInfo>(
  {
    typeHierarchy: s.optional(s.string()),
    logicalIdHierarchy: s.optional(s.string()),
    _keysMap: {
      typeHierarchy: "TypeHierarchy",
      logicalIdHierarchy: "LogicalIdHierarchy",
    },
  },
  { additionalProperties: s.json() },
);
