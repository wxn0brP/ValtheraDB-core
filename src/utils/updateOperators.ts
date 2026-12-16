import { UpdaterArg } from "../types/updater";
import { compileUpdater } from "./compileUpdater";

export { UPDATE_OPERATOR_NAMES } from "./compileUpdater";

/**
 * Updates an object with new values.
 * @param obj - The object to update.
 * @param field - An object containing new values to update in the target object.
 */
export function updateObjectAdvanced(
	obj: Record<string, any>,
	field: UpdaterArg,
) {
	compileUpdater(field)(obj);
}
