import { compileSearch } from "./compileSearch.js";
export { SEARCH_OPERATOR_NAMES } from "./compileSearch.js";
/**
 * Checks if an object meets the criteria specified in the fields with operators.
 */
export function hasFieldsAdvanced(obj, fields) {
    return compileSearch(fields)(obj);
}
