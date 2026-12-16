import { Arg } from "../types/arg.js";
export type SearchPredicate = (obj: any) => boolean;
export declare const SEARCH_OPERATOR_NAMES: string[];
export declare function compileSearch(search: Arg): SearchPredicate;
