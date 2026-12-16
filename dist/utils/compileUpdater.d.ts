import { UpdaterArg } from "../types/updater.js";
export type UpdateApplier = (obj: Record<string, any>) => void;
export declare const UPDATE_OPERATOR_NAMES: string[];
export declare function compileUpdater(field: UpdaterArg): UpdateApplier;
