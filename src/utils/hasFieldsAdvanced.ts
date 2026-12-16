import { Arg } from "../types/arg";
import { compileSearch } from "./compileSearch";

export { SEARCH_OPERATOR_NAMES } from "./compileSearch";

/**
 * Checks if an object meets the criteria specified in the fields with operators.
 */
export function hasFieldsAdvanced(obj: Object, fields: Arg) {
	return compileSearch(fields)(obj);
}
