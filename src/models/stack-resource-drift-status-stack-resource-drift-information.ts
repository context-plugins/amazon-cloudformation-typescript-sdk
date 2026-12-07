import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Status of the resource's actual configuration compared to its expected configuration DELETED: The
 * resource differs from its expected configuration in that it has been deleted. MODIFIED: The
 * resource differs from its expected configuration. NOT_CHECKED: CloudFormation has not checked if
 * the resource differs from its expected configuration. Any resources that do not currently support
 * drift detection have a status of NOT_CHECKED. For more information, see Resource type support for
 * imports and drift detection. IN_SYNC: The resource's actual configuration matches its expected
 * configuration.
 */
export const StackResourceDriftStatusStackResourceDriftInformation = {
  InSync: "IN_SYNC",
  Modified: "MODIFIED",
  Deleted: "DELETED",
  NotChecked: "NOT_CHECKED",
  Unknown: "UNKNOWN",
  Unsupported: "UNSUPPORTED",
} as const;
export type StackResourceDriftStatusStackResourceDriftInformation =
  | (typeof StackResourceDriftStatusStackResourceDriftInformation)[keyof typeof StackResourceDriftStatusStackResourceDriftInformation]
  | (string & {});

export const stackResourceDriftStatusStackResourceDriftInformationSchema: EnumSchema<StackResourceDriftStatusStackResourceDriftInformation> =
  s.enumOf<StackResourceDriftStatusStackResourceDriftInformation>(
    StackResourceDriftStatusStackResourceDriftInformation,
  );
