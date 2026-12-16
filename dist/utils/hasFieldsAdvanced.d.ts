import { Arg } from "../types/arg.js";
export { SEARCH_OPERATOR_NAMES } from "./compileSearch.js";
/**
 * Checks if an object meets the criteria specified in the fields with operators.
 */
export declare function hasFieldsAdvanced(obj: Object, fields: Arg): boolean;
