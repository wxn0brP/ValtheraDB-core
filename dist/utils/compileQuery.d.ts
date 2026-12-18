import { VQuery } from "../types/query.js";
import { SearchPredicate } from "./compileSearch.js";
import { UpdateApplier } from "./compileUpdater.js";
type CompiledQuerySource = {
    search?: any;
    updater?: any;
    compiledSearch?: (obj: any) => boolean;
    compiledUpdater?: (obj: any) => void;
};
/**
 * Validate a query and precompile its search and updater once.
 * Reuse the returned query for repeated operations. Treat it as immutable
 * afterwards: changing `search` or `updater` requires calling this again.
 */
export declare function compileQuery(query: VQuery, op?: string): VQuery;
/** Use a precompiled predicate when present, otherwise compile the search. */
export declare function resolveCompiledSearch(config: CompiledQuerySource): SearchPredicate;
/** Use a precompiled applier when present, otherwise compile the updater. */
export declare function resolveCompiledUpdater(config: CompiledQuerySource): UpdateApplier;
export {};
