const UNIQUE_WINDOW_MS = 1000;
const TIMESTAMPS_TRIM_AT = 1024;
export function getIdData() {
    return {
        usedIds: new Map(),
        lastId: undefined,
        lastTimeStr: "",
        lastCounter: 0,
        recentIdsTimestamps: [],
        startIndex: 0,
        lastGeneratedMs: 0,
        lastRandomValue: 0,
    };
}
const defaultIdData = getIdData();
/**
 * Generates a unique random identifier based on time and parts.
 *
 * @param {number[]} [parts] - an array of lengths of parts of the identifier
 * @returns {Id} - a new unique identifier
 */
export function genId(parts = null, idData = defaultIdData) {
    if (parts === null)
        parts = [
            1,
            1,
        ];
    const time = getTime();
    const id = getUniqueRandom({
        time,
        partsSchema: parts,
        s: 0,
    }, idData);
    return id;
}
function expireUsedIds(idData, now) {
    for (const [id, expiresAt] of idData.usedIds) {
        if (expiresAt > now)
            break;
        idData.usedIds.delete(id);
    }
}
/**
 * Generates a unique random identifier based on time and parts.
 */
function getUniqueRandom(opts, idData) {
    const partsLengthSum = opts.partsSchema.reduce((acc, num) => acc + num, 0);
    const now = Date.now();
    expireUsedIds(idData, now);
    while (true) {
        let minValue = 0;
        if (idData.lastTimeStr === opts.time) {
            minValue = idData.lastCounter + 1;
        }
        const partsData = generateBase36InRange(minValue, partsLengthSum, idData);
        const parts = splitStringByArray(opts.partsSchema, partsData);
        const id = [
            opts.time,
            ...parts,
        ].join("-");
        const expiresAt = idData.usedIds.get(id);
        if (expiresAt === undefined || expiresAt <= now) {
            if (expiresAt !== undefined)
                idData.usedIds.delete(id);
            idData.usedIds.set(id, now + UNIQUE_WINDOW_MS);
            idData.lastId = id;
            idData.lastTimeStr = opts.time;
            idData.lastCounter = idData.lastRandomValue;
            return id;
        }
        opts.s++;
        if (opts.s >= partsLengthSum) {
            opts.time = getTime();
            opts.s = 0;
        }
    }
}
/**
 * Tracks the current load of the application by counting the number of ids that have been generated in the last second.
 * @returns The number of ids that have been generated in the last second.
 */
function trackLoad(idData) {
    const now = Date.now();
    idData.recentIdsTimestamps.push(now);
    while (idData.startIndex < idData.recentIdsTimestamps.length &&
        idData.recentIdsTimestamps[idData.startIndex] < now - 1) {
        idData.startIndex++;
    }
    const load = idData.recentIdsTimestamps.length - idData.startIndex;
    if (idData.startIndex > TIMESTAMPS_TRIM_AT &&
        idData.startIndex * 2 > idData.recentIdsTimestamps.length) {
        idData.recentIdsTimestamps = idData.recentIdsTimestamps.slice(idData.startIndex);
        idData.startIndex = 0;
    }
    return load;
}
/**
 * Generates a base-36 encoded string with a specified length based on a random value within a range.
 *
 * The function calculates a random value within the base-36 range determined by the provided
 * `minValue` and `length`. It uses a bias mechanism to adjust the randomness based on the
 * current load, ensuring unique generation over short periods. If the system load is low or
 * the current millisecond has changed, a new random value is generated. Otherwise, the random
 * value is incremented by a small amount with certain probabilities.
 *
 * @param minValue - The minimum value for the base-36 encoded number.
 * @param length - The length of the resulting base-36 string.
 * @returns A base-36 encoded string representation of the random value, padded to the specified length.
 */
function generateBase36InRange(minValue, length, idData) {
    const maxValue = Math.pow(36, length) - 1;
    const load = trackLoad(idData);
    const currentMs = Date.now();
    if (load < 3 || currentMs !== idData.lastGeneratedMs) {
        idData.lastRandomValue = biasedRandomInRange(minValue, maxValue);
        idData.lastGeneratedMs = currentMs;
    }
    else {
        const rand = Math.random();
        if (rand < 0.6) {
            idData.lastRandomValue += 1;
        }
        else if (rand < 0.9) {
            idData.lastRandomValue += 2;
        }
        else {
            idData.lastRandomValue = biasedRandomInRange(idData.lastRandomValue, maxValue);
        }
    }
    return idData.lastRandomValue.toString(36).padStart(length, "0");
}
/**
 * Generates a random number between the specified range, but with a bias towards the lower
 * end of the range. The bias is calculated as the cube root of the random value, which
 * will make the random value more likely to be closer to the minimum value.
 * @param min - The minimum value of the range.
 * @param max - The maximum value of the range.
 * @returns A random number between the specified range, with a bias towards the lower end.
 */
function biasedRandomInRange(min, max) {
    let randomValue = min;
    const bias = Math.pow(Math.random(), 3);
    randomValue = Math.floor(min + (max - min) * bias);
    return Math.min(randomValue, max);
}
/**
 * Splits a string into an array of substrings, where each substring is determined by
 * the values in the provided array.
 *
 * @param arr - An array of numbers, where each number represents the length of a substring.
 * @param str - The string to split.
 * @returns An array of substrings, where each element is a substring of the original string,
 *          determined by the corresponding element in the provided array.
 */
function splitStringByArray(arr, str) {
    let start = 0;
    // biome-ignore lint/suspicious/noAssignInExpressions: false positive
    return arr.map(length => str.slice(start, (start += length)));
}
/**
 * Gets the current time in a base36 string format.
 */
function getTime() {
    return Date.now().toString(36);
}
