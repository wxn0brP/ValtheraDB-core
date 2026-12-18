import { QueryValidationError } from "../errors";
import { Arg } from "../types/arg";
import { compareIds } from "./id";
import { isUnsafeKey } from "./security";

type Handler = (data: any, value: any, key: string) => boolean;
export type SearchPredicate = (obj: any) => boolean;

const SEARCH_HANDLERS: Record<string, Handler> = {
	ne: (data, value) => data !== value,
	gt: (data, value) => typeof data === typeof value && data > value,
	lt: (data, value) => typeof data === typeof value && data < value,
	gte: (data, value) => typeof data === typeof value && data >= value,
	lte: (data, value) => typeof data === typeof value && data <= value,
	in: (data, value) => value.includes(data),
	nin: (data, value) => !value.includes(data),
	type: (data, value) => typeof data === value,

	exists: (targetObj, shouldExist, key) => {
		if (shouldExist && !Object.hasOwn(targetObj, key)) return false;
		if (!shouldExist && Object.hasOwn(targetObj, key)) return false;
		return true;
	},
	regex: (data, regexData) => typeof data === "string" && regexData.test(data),
	size: (data, size) => {
		if (Array.isArray(data) || typeof data === "string") {
			return data.length === size;
		} else {
			return false;
		}
	},

	startswith: (data, value) =>
		typeof data === "string" && data.startsWith(value),
	endswith: (data, value) => typeof data === "string" && data.endsWith(value),
	istartswith: (data, value) =>
		typeof data === "string" &&
		data.toLowerCase().startsWith(value.toLowerCase()),
	iendswith: (data, value) =>
		typeof data === "string" &&
		data.toLowerCase().endsWith(value.toLowerCase()),
	between: (data, value) =>
		typeof data === "number" && data >= value[0] && data <= value[1],
	arrinc: (data, values) =>
		Array.isArray(data) && values.some((val: any) => data.includes(val)),
	arrincall: (data, values) =>
		Array.isArray(data) && values.every((val: any) => data.includes(val)),

	idgt: (data, value) => compareIds(data, value) > 0,
	idlt: (data, value) => compareIds(data, value) < 0,
	idgte: (data, value) => compareIds(data, value) >= 0,
	idlte: (data, value) => compareIds(data, value) <= 0,
};

export const SEARCH_OPERATOR_NAMES = Object.keys(SEARCH_HANDLERS).map(
	name => `$${name}`,
);

const ALWAYS: SearchPredicate = () => true;

function allOf(tests: SearchPredicate[]): SearchPredicate {
	return obj => {
		for (const test of tests) if (!test(obj)) return false;
		return true;
	};
}

const isDeepOperand = (value: any) =>
	typeof value === "object" &&
	value !== null &&
	!Array.isArray(value) &&
	!(value instanceof RegExp);

function compileLeaf(
	path: string[],
	operand: any,
	raw: string,
	handler: Handler,
): SearchPredicate {
	const last = path.length - 1;

	if (last === 0) {
		const key = path[0];
		return raw === "exists"
			? obj => handler(obj, operand, key)
			: obj =>
					handler(
						obj != null && Object.hasOwn(obj, key) ? obj[key] : undefined,
						operand,
						key,
					);
	}

	const missingParent = raw === "exists" ? !operand : false;

	return obj => {
		let parent: any = obj;
		for (let i = 0; i < last; i++) {
			if (parent === null || typeof parent !== "object") return missingParent;
			const key = path[i];
			parent = Object.hasOwn(parent, key) ? parent[key] : undefined;
		}
		if (parent === null || typeof parent !== "object") return missingParent;
		const key = path[last];
		const target = Object.hasOwn(parent, key) ? parent[key] : undefined;
		return raw === "exists"
			? handler(parent, operand, key)
			: handler(target, operand, key);
	};
}

function compileLeaves(
	path: string[],
	operand: any,
	raw: string,
): SearchPredicate[] {
	const handler = Object.hasOwn(SEARCH_HANDLERS, raw)
		? SEARCH_HANDLERS[raw]
		: undefined;
	if (!handler) return [];

	if (isDeepOperand(operand)) {
		const tests: SearchPredicate[] = [];
		for (const [key, value] of Object.entries(operand)) {
			if (isUnsafeKey(key)) continue;
			tests.push(
				...compileLeaves(
					[
						...path,
						key,
					],
					value,
					raw,
				),
			);
		}
		return tests;
	}

	// Only arrays: string.includes has different semantics than a Set of characters.
	if ((raw === "in" || raw === "nin") && Array.isArray(operand)) {
		const values = new Set(operand);
		return [
			compileLeaf(
				path,
				operand,
				raw,
				raw === "in" ? data => values.has(data) : data => !values.has(data),
			),
		];
	}

	return [
		compileLeaf(path, operand, raw, handler),
	];
}

function compileHasFields(fields: any): SearchPredicate {
	if (fields === null || typeof fields !== "object") {
		return () => {
			throw new QueryValidationError("Fields must be an object", {
				op: "search",
			});
		};
	}

	const entries = Object.keys(fields).map(key => {
		const value = fields[key];
		return typeof value === "object" && value !== null
			? ([
					key,
					true,
					compileHasFields(value),
				] as const)
			: ([
					key,
					false,
					value,
				] as const);
	});

	return obj => {
		if (obj === null || obj === undefined) return false;
		for (const [key, nested, expected] of entries) {
			if (!Object.hasOwn(obj, key)) return false;
			if (nested) {
				if (!(expected as SearchPredicate)(obj[key])) return false;
			} else if (obj[key] !== expected) return false;
		}
		return true;
	};
}

export function compileSearch(search: Arg): SearchPredicate {
	if (Object.keys(search).length === 0) return ALWAYS;

	const $fields: Record<string, any> = {};
	const subsetFields: Record<string, any> = {};
	let hasSubset = false;

	for (const key in search) {
		if (!Object.hasOwn(search, key) || isUnsafeKey(key)) continue;
		if (key.charCodeAt(0) === 36) {
			$fields[key.toLowerCase()] = search[key];
		} else {
			subsetFields[key] = search[key];
			hasSubset = true;
		}
	}

	const tests: SearchPredicate[] = [];
	if (hasSubset) tests.push(compileHasFields(subsetFields));
	if (Object.keys($fields).length === 0) return allOf(tests);

	if (Object.hasOwn($fields, "$subset"))
		tests.push(compileHasFields($fields["$subset"]));

	for (const [field, value] of Object.entries($fields)) {
		const raw = field.slice(1);
		for (const [key, operand] of Object.entries(value as Record<string, any>)) {
			if (isUnsafeKey(key)) continue;
			tests.push(
				...compileLeaves(
					[
						key,
					],
					operand,
					raw,
				),
			);
		}
	}

	if (Object.hasOwn($fields, "$not")) {
		const negated = compileSearch($fields["$not"]);
		tests.push(obj => !negated(obj));
	}

	if (Object.hasOwn($fields, "$and")) {
		const branches = ($fields["$and"] as Object[]).map(compileSearch);
		return allOf([
			...tests,
			obj => branches.every(branch => branch(obj)),
		]);
	}

	if (Object.hasOwn($fields, "$or")) {
		const branches = ($fields["$or"] as Object[]).map(compileSearch);
		tests.push(obj => branches.some(branch => branch(obj)));
	}

	return allOf(tests);
}
