import { QueryValidationError } from "../errors.js";
import { _deepMerge } from "./merge.js";
import { isUnsafeKey } from "./security.js";
const UPDATE_HANDLERS = {
    push: (item, updater) => {
        if (Array.isArray(item)) {
            item.push(updater);
            return item;
        }
        return [
            updater,
        ];
    },
    pushall: (item, updater) => {
        if (Array.isArray(item)) {
            item.push(...updater);
            return item;
        }
        return updater;
    },
    pushset: (item, updater) => {
        if (Array.isArray(item)) {
            item.push(updater);
            return [
                ...new Set(item),
            ];
        }
        return [
            updater,
        ];
    },
    pull: (item, updater) => {
        if (Array.isArray(item))
            return item.filter(i => i !== updater);
    },
    pullall: (item, updater) => {
        if (Array.isArray(item))
            return item.filter(i => !updater.includes(i));
    },
    merge: (item, updater) => {
        if (Array.isArray(item) && Array.isArray(updater)) {
            return [
                ...item,
                ...updater,
            ];
        }
        if (typeof item === "object" &&
            item !== null &&
            typeof updater === "object" &&
            updater !== null &&
            !Array.isArray(item) &&
            !Array.isArray(updater)) {
            for (const key of Object.keys(updater)) {
                if (isUnsafeKey(key))
                    continue;
                item[key] = updater[key];
            }
            return item;
        }
        return updater;
    },
    inc: (item, updater, key, deepObj) => {
        if (typeof item === "number" && typeof updater === "number") {
            return item + updater;
        }
        if (!Object.hasOwn(deepObj, key))
            return updater;
        throw new QueryValidationError(`Cannot increment non-numeric value at key: ${key}`, {
            op: "update",
            key,
        });
    },
    dec: (item, updater, key, deepObj) => {
        if (typeof item === "number" && typeof updater === "number") {
            return item - updater;
        }
        if (!Object.hasOwn(deepObj, key))
            return -updater;
        throw new QueryValidationError(`Cannot decrement non-numeric value at key: ${key}`, {
            op: "update",
            key,
        });
    },
    rename: (_, newKey, oldKey, deepObj) => {
        if (isUnsafeKey(oldKey))
            return;
        if (isUnsafeKey(newKey))
            return;
        if (Object.hasOwn(deepObj, oldKey)) {
            deepObj[newKey] = deepObj[oldKey];
            delete deepObj[oldKey];
        }
    },
    set: (_, value) => value,
    unset: (_, __, key, deepObj) => {
        if (Object.hasOwn(deepObj, key))
            delete deepObj[key];
    },
};
export const UPDATE_OPERATOR_NAMES = [
    ...Object.keys(UPDATE_HANDLERS).map(name => `$${name}`),
    "$deepmerge",
];
const NOOP = () => { };
function collectLeaves(path, operand, raw, leaves) {
    const handler = Object.hasOwn(UPDATE_HANDLERS, raw)
        ? UPDATE_HANDLERS[raw]
        : undefined;
    if (!handler)
        return;
    if (raw !== "set" &&
        typeof operand === "object" &&
        operand !== null &&
        !Array.isArray(operand)) {
        for (const [key, value] of Object.entries(operand)) {
            if (isUnsafeKey(key))
                continue;
            collectLeaves([
                ...path,
                key,
            ], value, raw, leaves);
        }
        return;
    }
    leaves.push({
        path,
        operand,
        handler,
    });
}
function compileMainUpdate($fields) {
    const leaves = [];
    for (const [field, value] of Object.entries($fields)) {
        const raw = field.slice(1);
        for (const [key, operand] of Object.entries(value)) {
            if (isUnsafeKey(key))
                continue;
            collectLeaves([
                key,
            ], operand, raw, leaves);
        }
    }
    return obj => {
        for (const { path, operand, handler } of leaves) {
            let parent = obj;
            for (let i = 0; i < path.length - 1; i++) {
                const key = path[i];
                if (!Object.hasOwn(parent, key) || !parent[key])
                    parent[key] = {};
                parent = parent[key];
            }
            const key = path[path.length - 1];
            const result = handler(parent?.[key], operand, key, parent);
            if (result !== undefined)
                parent[key] = result;
        }
    };
}
export function compileUpdater(field) {
    if (Object.keys(field).length === 0)
        return NOOP;
    const $fields = {};
    const subsetFields = {};
    let hasDollar = false;
    let hasSubset = false;
    for (const key in field) {
        if (!Object.hasOwn(field, key) || isUnsafeKey(key))
            continue;
        if (key.charCodeAt(0) === 36) {
            $fields[key.toLowerCase()] = field[key];
            hasDollar = true;
        }
        else {
            subsetFields[key] = field[key];
            hasSubset = true;
        }
    }
    const appliers = [];
    if (hasDollar) {
        appliers.push(compileMainUpdate($fields));
        if (Object.hasOwn($fields, "$deepmerge")) {
            const operand = $fields["$deepmerge"];
            appliers.push(obj => {
                if (Object.keys(obj).length)
                    _deepMerge(obj, operand);
            });
        }
    }
    if (hasSubset) {
        const entries = Object.entries(subsetFields).filter(([key]) => !isUnsafeKey(key));
        appliers.push(obj => {
            for (const [key, value] of entries)
                obj[key] = value;
        });
    }
    return obj => {
        for (const apply of appliers)
            apply(obj);
    };
}
