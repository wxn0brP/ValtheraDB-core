import { compileSearch } from "./compileSearch.js";
import { compileUpdater } from "./compileUpdater.js";
import { validateQuery } from "./validateQuery.js";
/**
 * Validate a query and precompile its search and updater once.
 * Reuse the returned query for repeated operations. Treat it as immutable
 * afterwards: changing `search` or `updater` requires calling this again.
 */
export function compileQuery(query, op) {
    validateQuery(query, op);
    if (query.search !== undefined && query.search !== null)
        query.compiledSearch = compileSearch(query.search);
    if (query.updater !== undefined && query.updater !== null)
        query.compiledUpdater = compileUpdater(query.updater);
    return query;
}
/** Use a precompiled predicate when present, otherwise compile the search. */
export function resolveCompiledSearch(config) {
    return config.compiledSearch ?? compileSearch(config.search ?? {});
}
/** Use a precompiled applier when present, otherwise compile the updater. */
export function resolveCompiledUpdater(config) {
    return config.compiledUpdater ?? compileUpdater(config.updater ?? {});
}
