import { compareSafe } from "./compare.js";
import { isUnsafeKey } from "./security.js";
function getOwnValue(obj, key) {
    return Object.hasOwn(obj, key) ? obj[key] : undefined;
}
export async function findUtil(query, fileCpuOrData, files, fileCpuOpts) {
    const { dbFindOpts = {} } = query;
    const { reverse = false, offset = 0, sortBy, sortAsc = true, min, max, avg, sum, distinct, groupBy, count, } = dbFindOpts;
    let limit = dbFindOpts.limit ?? -1;
    if (limit === Infinity)
        limit = -1;
    const needsAllData = min || max || avg || sum || distinct || groupBy || count || sortBy;
    let datas = [];
    let skippedEntries = 0;
    if (Array.isArray(fileCpuOrData)) {
        const src = fileCpuOrData;
        const len = src.length;
        if (reverse && !sortBy) {
            datas = new Array(len);
            for (let i = 0; i < len; i++)
                datas[i] = src[len - 1 - i];
        }
        else {
            datas = src.slice();
        }
        if (!needsAllData) {
            if (offset > 0 || limit !== -1) {
                const start = offset;
                const end = limit !== -1 ? offset + limit : undefined;
                datas = datas.slice(start, end);
            }
        }
    }
    else {
        const filesToProcess = reverse && !sortBy
            ? [
                ...files,
            ].reverse()
            : files;
        for (const f of filesToProcess) {
            let entries = (await fileCpuOrData.find(f, query, fileCpuOpts));
            if (reverse && !sortBy)
                entries.reverse();
            if (needsAllData) {
                for (let i = 0; i < entries.length; i++)
                    datas.push(entries[i]);
                continue;
            }
            if (offset > skippedEntries) {
                const toSkip = offset - skippedEntries;
                if (entries.length <= toSkip) {
                    skippedEntries += entries.length;
                    continue;
                }
                entries = entries.slice(toSkip);
                skippedEntries = offset;
            }
            if (limit !== -1) {
                const remaining = limit - datas.length;
                if (entries.length > remaining)
                    entries = entries.slice(0, remaining);
            }
            for (let i = 0; i < entries.length; i++)
                datas.push(entries[i]);
            if (limit !== -1 && datas.length >= limit)
                return datas;
        }
    }
    if (!needsAllData)
        return datas;
    if (datas.length === 0)
        return [];
    const hasAggregations = min || max || avg || sum || groupBy || count;
    if (hasAggregations) {
        const groups = new Map();
        const groupKeys = (Array.isArray(groupBy)
            ? groupBy
            : groupBy
                ? [
                    groupBy,
                ]
                : []).filter(key => !isUnsafeKey(key));
        if (groupKeys.length) {
            for (const data of datas) {
                let key = String(getOwnValue(data, groupKeys[0]) ?? "");
                for (let i = 1; i < groupKeys.length; i++) {
                    key += "|" + String(getOwnValue(data, groupKeys[i]) ?? "");
                }
                let group = groups.get(key);
                if (!group) {
                    group = [];
                    groups.set(key, group);
                }
                group.push(data);
            }
        }
        else {
            groups.set("all", datas.slice());
        }
        const aggSpecs = [];
        const nullSlots = [];
        const sources = [
            [
                "count",
                count,
            ],
            [
                "min",
                min,
            ],
            [
                "max",
                max,
            ],
            [
                "avg",
                avg,
            ],
            [
                "sum",
                sum,
            ],
        ];
        let aggSlots = 0;
        for (const [kind, obj] of sources) {
            if (!obj)
                continue;
            for (const [out, src] of Object.entries(obj)) {
                if (isUnsafeKey(out))
                    continue;
                aggSpecs.push({
                    out,
                    src,
                    kind,
                    slot: aggSlots,
                });
                if (kind === "min" || kind === "max")
                    nullSlots.push(aggSlots);
                aggSlots += kind === "avg" || kind === "sum" ? 2 : 1;
            }
        }
        const acc = new Array(aggSlots).fill(null);
        const aggregated = [];
        for (const [, groupItems] of groups) {
            const result = {};
            if (groupKeys.length) {
                const sample = groupItems[0];
                for (const k of groupKeys) {
                    if (Object.hasOwn(sample, k))
                        result[k] = sample[k];
                }
            }
            acc.fill(0);
            for (const slot of nullSlots)
                acc[slot] = null;
            for (const item of groupItems) {
                for (const spec of aggSpecs) {
                    const v = getOwnValue(item, spec.src);
                    if (spec.kind === "count") {
                        if (v !== undefined && v !== null)
                            acc[spec.slot] = acc[spec.slot] + 1;
                    }
                    else if (spec.kind === "min" || spec.kind === "max") {
                        if (typeof v === "number") {
                            const best = acc[spec.slot];
                            if (best === null || (spec.kind === "min" ? v < best : v > best))
                                acc[spec.slot] = v;
                        }
                    }
                    else if (typeof v === "number") {
                        acc[spec.slot] = acc[spec.slot] + v;
                        acc[spec.slot + 1] = acc[spec.slot + 1] + 1;
                    }
                }
            }
            for (const spec of aggSpecs) {
                if (spec.kind === "count") {
                    result[spec.out] = acc[spec.slot];
                }
                else if (spec.kind === "min" || spec.kind === "max") {
                    result[spec.out] = acc[spec.slot];
                }
                else {
                    const total = acc[spec.slot];
                    const c = acc[spec.slot + 1];
                    result[spec.out] =
                        c > 0 ? (spec.kind === "avg" ? total / c : total) : null;
                }
            }
            aggregated.push(result);
        }
        datas = aggregated;
    }
    if (distinct && !isUnsafeKey(distinct)) {
        const seen = new Set();
        const result = [];
        for (let i = 0; i < datas.length; i++) {
            const val = getOwnValue(datas[i], distinct);
            const key = typeof val === "object" && val !== null ? JSON.stringify(val) : val;
            if (!seen.has(key)) {
                seen.add(key);
                result.push(datas[i]);
            }
        }
        datas = result;
    }
    if (sortBy) {
        if (sortBy === "random()") {
            datas.sort(() => Math.random() - 0.5);
        }
        else if (Array.isArray(sortBy)) {
            datas.sort((a, b) => {
                for (const { field, asc = true } of sortBy) {
                    const dir = asc ? 1 : -1;
                    const cmp = compareSafe(getOwnValue(a, field), getOwnValue(b, field)) * dir;
                    if (cmp !== 0)
                        return cmp;
                }
                return 0;
            });
        }
        else {
            const dir = sortAsc ? 1 : -1;
            datas.sort((a, b) => compareSafe(getOwnValue(a, sortBy), getOwnValue(b, sortBy)) * dir);
        }
    }
    if (offset > 0 || limit !== -1) {
        const start = offset;
        const end = limit !== -1 ? offset + limit : undefined;
        datas = datas.slice(start, end);
    }
    return datas;
}
