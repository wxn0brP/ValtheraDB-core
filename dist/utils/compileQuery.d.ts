import { VQuery } from "../types/query";
import { SearchPredicate } from "./compileSearch";
import { UpdateApplier } from "./compileUpdater";
type CompiledQuerySource = {
    search?: any;
    updater?: any;
    compiledSearch?: (obj: any) => boolean;
    compiledUpdater?: (obj: any) => void;
};
export declare function compileQuery(query: VQuery, op?: string): VQuery;
export declare function resolveCompiledSearch(config: CompiledQuerySource): SearchPredicate;
export declare function resolveCompiledUpdater(config: CompiledQuerySource): UpdateApplier;
export {};
