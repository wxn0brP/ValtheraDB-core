import { UpdaterArg } from "../types/updater.js";
export { UPDATE_OPERATOR_NAMES } from "./compileUpdater.js";
/**
 * Updates an object with new values.
 * @param obj - The object to update.
 * @param field - An object containing new values to update in the target object.
 */
export declare function updateObjectAdvanced(obj: Record<string, any>, field: UpdaterArg): void;
