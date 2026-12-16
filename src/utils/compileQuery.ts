import { VQuery } from "../types/query";
import { compileSearch, SearchPredicate } from "./compileSearch";
import { compileUpdater, UpdateApplier } from "./compileUpdater";
import { validateQuery } from "./validateQuery";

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
export function compileQuery(query: VQuery, op?: string): VQuery {
	validateQuery(query, op);
	if (query.search !== undefined && query.search !== null)
		query.compiledSearch = compileSearch(query.search);
	if (query.updater !== undefined && query.updater !== null)
		query.compiledUpdater = compileUpdater(query.updater);
	return query;
}

/** Use a precompiled predicate when present, otherwise compile the search. */
export function resolveCompiledSearch(
	config: CompiledQuerySource,
): SearchPredicate {
	return config.compiledSearch ?? compileSearch(config.search ?? {});
}

/** Use a precompiled applier when present, otherwise compile the updater. */
export function resolveCompiledUpdater(
	config: CompiledQuerySource,
): UpdateApplier {
	return config.compiledUpdater ?? compileUpdater(config.updater ?? {});
}
