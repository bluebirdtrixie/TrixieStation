(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return["[project]/node_modules/fuse.js/dist/fuse.mjs [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>entry_default
]);
/**
 * Fuse.js v7.5.0 - Lightweight fuzzy-search (http://fusejs.io)
 *
 * Copyright (c) 2026 Kiro Risk (http://kiro.me)
 * All Rights Reserved. Apache Software License 2.0
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 */ //#region src/helpers/typeGuards.ts
function isArray(value) {
    return !Array.isArray ? getTag(value) === "[object Array]" : Array.isArray(value);
}
function baseToString(value) {
    if (typeof value == "string") return value;
    if (typeof value === "bigint") return value.toString();
    const result = value + "";
    return result == "0" && 1 / value == -Infinity ? "-0" : result;
}
function toString(value) {
    return value == null ? "" : baseToString(value);
}
function isString(value) {
    return typeof value === "string";
}
function isNumber(value) {
    return typeof value === "number";
}
function isBoolean(value) {
    return value === true || value === false || isObjectLike(value) && getTag(value) == "[object Boolean]";
}
function isObject(value) {
    return typeof value === "object";
}
function isObjectLike(value) {
    return isObject(value) && value !== null;
}
function isDefined(value) {
    return value !== void 0 && value !== null;
}
function isBlank(value) {
    return !value.trim().length;
}
function getTag(value) {
    return value == null ? value === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(value);
}
//#endregion
//#region src/core/errorMessages.ts
const INCORRECT_INDEX_TYPE = "Incorrect 'index' type";
const INVALID_DOC_INDEX = "Invalid doc index: must be a non-negative integer within the bounds of the docs array";
const LOGICAL_SEARCH_INVALID_QUERY_FOR_KEY = (key)=>`Invalid value for key ${key}`;
const PATTERN_LENGTH_TOO_LARGE = (max)=>`Pattern length exceeds max of ${max}.`;
const MISSING_KEY_PROPERTY = (name)=>`Missing ${name} property in key`;
const INVALID_KEY_WEIGHT_VALUE = (key)=>`Property 'weight' in key '${key}' must be a positive integer`;
const FUSE_MATCH_TOKEN_SEARCH_UNSUPPORTED = "Fuse.match does not support useTokenSearch: token search requires corpus-level statistics (df, fieldCount) that a one-off string comparison does not have. Use new Fuse(...).search(...) instead.";
//#endregion
//#region src/tools/KeyStore.ts
const hasOwn = Object.prototype.hasOwnProperty;
var KeyStore = class {
    constructor(keys){
        this._keys = [];
        this._keyMap = {};
        let totalWeight = 0;
        keys.forEach((key)=>{
            const obj = createKey(key);
            this._keys.push(obj);
            this._keyMap[obj.id] = obj;
            totalWeight += obj.weight;
        });
        this._keys.forEach((key)=>{
            key.weight /= totalWeight;
        });
    }
    get(keyId) {
        return this._keyMap[keyId];
    }
    keys() {
        return this._keys;
    }
    toJSON() {
        return JSON.stringify(this._keys);
    }
};
function createKey(key) {
    let path = null;
    let id = null;
    let src = null;
    let weight = 1;
    let getFn = null;
    if (isString(key) || isArray(key)) {
        src = key;
        path = createKeyPath(key);
        id = createKeyId(key);
    } else {
        if (!hasOwn.call(key, "name")) throw new Error(MISSING_KEY_PROPERTY("name"));
        const name = key.name;
        src = name;
        if (hasOwn.call(key, "weight") && key.weight !== void 0) {
            weight = key.weight;
            if (weight <= 0) throw new Error(INVALID_KEY_WEIGHT_VALUE(createKeyId(name)));
        }
        path = createKeyPath(name);
        id = createKeyId(name);
        getFn = key.getFn ?? null;
    }
    return {
        path,
        id,
        weight,
        src,
        getFn
    };
}
function createKeyPath(key) {
    return isArray(key) ? key : key.split(".");
}
function createKeyId(key) {
    return isArray(key) ? key.join(".") : key;
}
//#endregion
//#region src/helpers/get.ts
function get(obj, path) {
    const list = [];
    let arr = false;
    const deepGet = (obj, path, index, arrayIndex)=>{
        if (!isDefined(obj)) return;
        if (!path[index]) list.push(arrayIndex !== void 0 ? {
            v: obj,
            i: arrayIndex
        } : obj);
        else {
            const value = obj[path[index]];
            if (!isDefined(value)) return;
            if (index === path.length - 1 && (isString(value) || isNumber(value) || isBoolean(value) || typeof value === "bigint")) list.push(arrayIndex !== void 0 ? {
                v: toString(value),
                i: arrayIndex
            } : toString(value));
            else if (isArray(value)) {
                arr = true;
                for(let i = 0, len = value.length; i < len; i += 1)deepGet(value[i], path, index + 1, i);
            } else if (path.length) deepGet(value, path, index + 1, arrayIndex);
        }
    };
    deepGet(obj, isString(path) ? path.split(".") : path, 0);
    return arr ? list : list[0];
}
//#endregion
//#region src/core/config.ts
const MatchOptions = {
    includeMatches: false,
    findAllMatches: false,
    minMatchCharLength: 1
};
const BasicOptions = {
    isCaseSensitive: false,
    ignoreDiacritics: false,
    includeScore: false,
    keys: [],
    shouldSort: true,
    sortFn: (a, b)=>a.score === b.score ? a.idx < b.idx ? -1 : 1 : a.score < b.score ? -1 : 1
};
const FuzzyOptions = {
    location: 0,
    threshold: .6,
    distance: 100
};
const AdvancedOptions = {
    useExtendedSearch: false,
    useTokenSearch: false,
    tokenize: void 0,
    tokenMatch: "any",
    getFn: get,
    ignoreLocation: false,
    ignoreFieldNorm: false,
    fieldNormWeight: 1
};
const Config = Object.freeze({
    ...BasicOptions,
    ...MatchOptions,
    ...FuzzyOptions,
    ...AdvancedOptions
});
//#endregion
//#region src/tools/fieldNorm.ts
function isWordSeparator(code) {
    return code >= 9 && code <= 13 || code === 32 || code === 160;
}
function norm(weight = 1, mantissa = 3) {
    const cache = /* @__PURE__ */ new Map();
    const m = Math.pow(10, mantissa);
    return {
        get (value) {
            let numTokens = 0;
            let inWord = false;
            for(let i = 0; i < value.length; i++)if (!isWordSeparator(value.charCodeAt(i))) {
                if (!inWord) {
                    numTokens++;
                    inWord = true;
                }
            } else inWord = false;
            if (numTokens === 0) numTokens = 1;
            if (cache.has(numTokens)) return cache.get(numTokens);
            const n = Math.round(m / Math.pow(numTokens, .5 * weight)) / m;
            cache.set(numTokens, n);
            return n;
        },
        clear () {
            cache.clear();
        }
    };
}
//#endregion
//#region src/tools/FuseIndex.ts
var FuseIndex = class {
    constructor({ getFn = Config.getFn, fieldNormWeight = Config.fieldNormWeight } = {}){
        this.norm = norm(fieldNormWeight, 3);
        this.getFn = getFn;
        this.isCreated = false;
        this.docs = [];
        this.keys = [];
        this._keysMap = {};
        this.setIndexRecords();
    }
    setSources(docs = []) {
        this.docs = docs;
    }
    setIndexRecords(records = []) {
        this.records = records;
    }
    setKeys(keys = []) {
        this.keys = keys;
        this._keysMap = {};
        keys.forEach((key, idx)=>{
            this._keysMap[key.id] = idx;
        });
    }
    create() {
        if (this.isCreated || !this.docs.length) return;
        this.isCreated = true;
        const len = this.docs.length;
        this.records = new Array(len);
        let recordCount = 0;
        if (isString(this.docs[0])) for(let i = 0; i < len; i++){
            const record = this._createStringRecord(this.docs[i], i);
            if (record) this.records[recordCount++] = record;
        }
        else for(let i = 0; i < len; i++)this.records[recordCount++] = this._createObjectRecord(this.docs[i], i);
        this.records.length = recordCount;
        this.norm.clear();
    }
    add(doc, docIndex) {
        if (!Number.isInteger(docIndex) || docIndex < 0) throw new Error(INVALID_DOC_INDEX);
        if (isString(doc)) {
            const record = this._createStringRecord(doc, docIndex);
            if (record) this.records.push(record);
            return record;
        }
        const record = this._createObjectRecord(doc, docIndex);
        this.records.push(record);
        return record;
    }
    removeAt(idx) {
        if (!Number.isInteger(idx) || idx < 0) throw new Error(INVALID_DOC_INDEX);
        for(let i = 0, len = this.records.length; i < len; i += 1)if (this.records[i].i === idx) {
            this.records.splice(i, 1);
            break;
        }
        for(let i = 0, len = this.records.length; i < len; i += 1)if (this.records[i].i > idx) this.records[i].i -= 1;
    }
    removeAll(indices) {
        const toRemove = /* @__PURE__ */ new Set();
        for (const v of indices)if (Number.isInteger(v) && v >= 0) toRemove.add(v);
        if (toRemove.size === 0) return;
        this.records = this.records.filter((r)=>!toRemove.has(r.i));
        const sorted = Array.from(toRemove).sort((a, b)=>a - b);
        for (const record of this.records){
            let lo = 0;
            let hi = sorted.length;
            while(lo < hi){
                const mid = lo + hi >>> 1;
                if (sorted[mid] < record.i) lo = mid + 1;
                else hi = mid;
            }
            record.i -= lo;
        }
    }
    getValueForItemAtKeyId(item, keyId) {
        return item[this._keysMap[keyId]];
    }
    size() {
        return this.records.length;
    }
    _createStringRecord(doc, docIndex) {
        if (!isDefined(doc) || isBlank(doc)) return null;
        return {
            v: doc,
            i: docIndex,
            n: this.norm.get(doc)
        };
    }
    _createObjectRecord(doc, docIndex) {
        const record = {
            i: docIndex,
            $: {}
        };
        for(let keyIndex = 0, keyLen = this.keys.length; keyIndex < keyLen; keyIndex++){
            const key = this.keys[keyIndex];
            const value = key.getFn ? key.getFn(doc) : this.getFn(doc, key.path);
            if (!isDefined(value)) continue;
            if (isArray(value)) {
                const subRecords = [];
                for(let i = 0, len = value.length; i < len; i += 1){
                    const item = value[i];
                    if (!isDefined(item)) continue;
                    if (isString(item)) {
                        if (!isBlank(item)) {
                            const subRecord = {
                                v: item,
                                i,
                                n: this.norm.get(item)
                            };
                            subRecords.push(subRecord);
                        }
                    } else if (isDefined(item.v)) {
                        const text = isString(item.v) ? item.v : toString(item.v);
                        if (!isBlank(text)) {
                            const subRecord = {
                                v: text,
                                i: item.i,
                                n: this.norm.get(text)
                            };
                            subRecords.push(subRecord);
                        }
                    }
                }
                record.$[keyIndex] = subRecords;
            } else if (isString(value) && !isBlank(value)) {
                const subRecord = {
                    v: value,
                    n: this.norm.get(value)
                };
                record.$[keyIndex] = subRecord;
            }
        }
        return record;
    }
    toJSON() {
        return {
            keys: this.keys.map(({ getFn, ...key })=>key),
            records: this.records
        };
    }
};
function createIndex(keys, docs, { getFn = Config.getFn, fieldNormWeight = Config.fieldNormWeight } = {}) {
    const myIndex = new FuseIndex({
        getFn,
        fieldNormWeight
    });
    myIndex.setKeys(keys.map(createKey));
    myIndex.setSources(docs);
    myIndex.create();
    return myIndex;
}
function parseIndex(data, { getFn = Config.getFn, fieldNormWeight = Config.fieldNormWeight } = {}) {
    const { keys, records } = data;
    const myIndex = new FuseIndex({
        getFn,
        fieldNormWeight
    });
    myIndex.setKeys(keys);
    myIndex.setIndexRecords(records);
    return myIndex;
}
//#endregion
//#region src/search/bitap/convertMaskToIndices.ts
function convertMaskToIndices(matchmask = [], minMatchCharLength = Config.minMatchCharLength) {
    const indices = [];
    let start = -1;
    let end = -1;
    let i = 0;
    for(let len = matchmask.length; i < len; i += 1){
        const match = matchmask[i];
        if (match && start === -1) start = i;
        else if (!match && start !== -1) {
            end = i - 1;
            if (end - start + 1 >= minMatchCharLength) indices.push([
                start,
                end
            ]);
            start = -1;
        }
    }
    if (matchmask[i - 1] && i - start >= minMatchCharLength) indices.push([
        start,
        i - 1
    ]);
    return indices;
}
//#endregion
//#region src/search/bitap/search.ts
function search(text, pattern, patternAlphabet, { location = Config.location, distance = Config.distance, threshold = Config.threshold, findAllMatches = Config.findAllMatches, minMatchCharLength = Config.minMatchCharLength, includeMatches = Config.includeMatches, ignoreLocation = Config.ignoreLocation } = {}) {
    if (pattern.length > 32) throw new Error(PATTERN_LENGTH_TOO_LARGE(32));
    const patternLen = pattern.length;
    const textLen = text.length;
    const expectedLocation = Math.max(0, Math.min(location, textLen));
    let currentThreshold = threshold;
    let bestLocation = expectedLocation;
    const calcScore = (errors, currentLocation)=>{
        const accuracy = errors / patternLen;
        if (ignoreLocation) return accuracy;
        const proximity = Math.abs(expectedLocation - currentLocation);
        if (!distance) return proximity ? 1 : accuracy;
        return accuracy + proximity / distance;
    };
    const computeMatches = minMatchCharLength > 1 || includeMatches;
    const matchMask = computeMatches ? Array(textLen) : [];
    let index;
    while((index = text.indexOf(pattern, bestLocation)) > -1){
        const score = calcScore(0, index);
        currentThreshold = Math.min(score, currentThreshold);
        bestLocation = index + patternLen;
        if (computeMatches) {
            let i = 0;
            while(i < patternLen){
                matchMask[index + i] = 1;
                i += 1;
            }
        }
    }
    bestLocation = -1;
    let lastBitArr = [];
    let finalScore = 1;
    let bestErrors = 0;
    let binMax = patternLen + textLen;
    const mask = 1 << patternLen - 1;
    for(let i = 0; i < patternLen; i += 1){
        let binMin = 0;
        let binMid = binMax;
        while(binMin < binMid){
            if (calcScore(i, expectedLocation + binMid) <= currentThreshold) binMin = binMid;
            else binMax = binMid;
            binMid = Math.floor((binMax - binMin) / 2 + binMin);
        }
        binMax = binMid;
        let start = Math.max(1, expectedLocation - binMid + 1);
        const finish = findAllMatches ? textLen : Math.min(expectedLocation + binMid, textLen) + patternLen;
        const bitArr = Array(finish + 2);
        bitArr[finish + 1] = (1 << i) - 1;
        for(let j = finish; j >= start; j -= 1){
            const currentLocation = j - 1;
            const charMatch = patternAlphabet[text[currentLocation]];
            bitArr[j] = (bitArr[j + 1] << 1 | 1) & charMatch;
            if (i) bitArr[j] |= (lastBitArr[j + 1] | lastBitArr[j]) << 1 | 1 | lastBitArr[j + 1];
            if (bitArr[j] & mask) {
                finalScore = calcScore(i, currentLocation);
                if (finalScore <= currentThreshold) {
                    currentThreshold = finalScore;
                    bestLocation = currentLocation;
                    bestErrors = i;
                    if (bestLocation <= expectedLocation) break;
                    start = Math.max(1, 2 * expectedLocation - bestLocation);
                }
            }
        }
        if (calcScore(i + 1, expectedLocation) > currentThreshold) break;
        lastBitArr = bitArr;
    }
    if (computeMatches && bestLocation >= 0) {
        const matchEnd = Math.min(textLen - 1, bestLocation + patternLen - 1 + bestErrors);
        for(let k = bestLocation; k <= matchEnd; k += 1)if (patternAlphabet[text[k]]) matchMask[k] = 1;
    }
    const result = {
        isMatch: bestLocation >= 0,
        score: Math.max(.001, finalScore)
    };
    if (computeMatches) {
        const indices = convertMaskToIndices(matchMask, minMatchCharLength);
        if (!indices.length) result.isMatch = false;
        else if (includeMatches) result.indices = indices;
    }
    return result;
}
//#endregion
//#region src/search/bitap/createPatternAlphabet.ts
function createPatternAlphabet(pattern) {
    const mask = {};
    for(let i = 0, len = pattern.length; i < len; i += 1){
        const char = pattern.charAt(i);
        mask[char] = (mask[char] || 0) | 1 << len - i - 1;
    }
    return mask;
}
//#endregion
//#region src/helpers/mergeIndices.ts
function mergeIndices(indices) {
    if (indices.length <= 1) return indices;
    indices.sort((a, b)=>a[0] - b[0] || a[1] - b[1]);
    const merged = [
        indices[0]
    ];
    for(let i = 1, len = indices.length; i < len; i += 1){
        const last = merged[merged.length - 1];
        const curr = indices[i];
        if (curr[0] <= last[1] + 1) last[1] = Math.max(last[1], curr[1]);
        else merged.push(curr);
    }
    return merged;
}
//#endregion
//#region src/helpers/diacritics.ts
const NON_DECOMPOSABLE_MAP = {
    "ł": "l",
    "Ł": "L",
    "đ": "d",
    "Đ": "D",
    "ø": "o",
    "Ø": "O",
    "ħ": "h",
    "Ħ": "H",
    "ŧ": "t",
    "Ŧ": "T",
    "ı": "i",
    "ß": "ss"
};
const NON_DECOMPOSABLE_RE = new RegExp("[" + Object.keys(NON_DECOMPOSABLE_MAP).join("") + "]", "g");
const stripDiacritics = typeof String.prototype.normalize === "function" ? (str)=>str.normalize("NFD").replace(/[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u08D3-\u08E1\u08E3-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B56\u0B57\u0B62\u0B63\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0C00-\u0C04\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62\u0D63\u0D82\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DF2\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EB9\u0EBB\u0EBC\u0EC8-\u0ECD\u0F18\u0F19\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109D\u135D-\u135F\u1712-\u1714\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u180B-\u180D\u1885\u1886\u18A9\u1920-\u192B\u1930-\u193B\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F\u1AB0-\u1ABE\u1B00-\u1B04\u1B34-\u1B44\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BF3\u1C24-\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF2-\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DF9\u1DFB-\u1DFF\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA880\uA881\uA8B4-\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9E5\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F]/g, "").replace(NON_DECOMPOSABLE_RE, (ch)=>NON_DECOMPOSABLE_MAP[ch]) : (str)=>str;
//#endregion
//#region src/search/bitap/index.ts
var BitapSearch = class {
    constructor(pattern, { location = Config.location, threshold = Config.threshold, distance = Config.distance, includeMatches = Config.includeMatches, findAllMatches = Config.findAllMatches, minMatchCharLength = Config.minMatchCharLength, isCaseSensitive = Config.isCaseSensitive, ignoreDiacritics = Config.ignoreDiacritics, ignoreLocation = Config.ignoreLocation } = {}){
        this.options = {
            location,
            threshold,
            distance,
            includeMatches,
            findAllMatches,
            minMatchCharLength,
            isCaseSensitive,
            ignoreDiacritics,
            ignoreLocation
        };
        pattern = isCaseSensitive ? pattern : pattern.toLowerCase();
        pattern = ignoreDiacritics ? stripDiacritics(pattern) : pattern;
        this.pattern = pattern;
        this.chunks = [];
        if (!this.pattern.length) return;
        const addChunk = (pattern, startIndex)=>{
            this.chunks.push({
                pattern,
                alphabet: createPatternAlphabet(pattern),
                startIndex
            });
        };
        const len = this.pattern.length;
        if (len > 32) {
            let i = 0;
            const remainder = len % 32;
            const end = len - remainder;
            while(i < end){
                addChunk(this.pattern.substr(i, 32), i);
                i += 32;
            }
            if (remainder) {
                const startIndex = len - 32;
                addChunk(this.pattern.substr(startIndex), startIndex);
            }
        } else addChunk(this.pattern, 0);
    }
    searchIn(text) {
        const { isCaseSensitive, ignoreDiacritics, includeMatches } = this.options;
        text = isCaseSensitive ? text : text.toLowerCase();
        text = ignoreDiacritics ? stripDiacritics(text) : text;
        if (this.pattern === text) {
            if (text.length < this.options.minMatchCharLength) return {
                isMatch: false,
                score: 1
            };
            const result = {
                isMatch: true,
                score: 0
            };
            if (includeMatches) result.indices = [
                [
                    0,
                    text.length - 1
                ]
            ];
            return result;
        }
        const { location, distance, threshold, findAllMatches, minMatchCharLength, ignoreLocation } = this.options;
        const allIndices = [];
        let totalScore = 0;
        let hasMatches = false;
        this.chunks.forEach(({ pattern, alphabet, startIndex })=>{
            const { isMatch, score, indices } = search(text, pattern, alphabet, {
                location: location + startIndex,
                distance,
                threshold,
                findAllMatches,
                minMatchCharLength,
                includeMatches,
                ignoreLocation
            });
            if (isMatch) hasMatches = true;
            totalScore += score;
            if (isMatch && indices) allIndices.push(...indices);
        });
        const result = {
            isMatch: hasMatches,
            score: hasMatches ? totalScore / this.chunks.length : 1
        };
        if (hasMatches && includeMatches) result.indices = mergeIndices(allIndices);
        return result;
    }
};
//#endregion
//#region src/search/extended/matchers.ts
const MULTI_MATCH_TYPES = new Set([
    "fuzzy",
    "include"
]);
function isInverse(type) {
    return type.startsWith("inverse");
}
const matchers = [
    {
        type: "exact",
        multiRegex: /^="(.*)"$/,
        singleRegex: /^=(.*)$/,
        create: (pattern)=>({
                type: "exact",
                search (text) {
                    const isMatch = text === pattern;
                    return {
                        isMatch,
                        score: isMatch ? 0 : 1,
                        indices: [
                            0,
                            pattern.length - 1
                        ]
                    };
                }
            })
    },
    {
        type: "include",
        multiRegex: /^'"(.*)"$/,
        singleRegex: /^'(.*)$/,
        create: (pattern)=>({
                type: "include",
                search (text) {
                    let location = 0;
                    let index;
                    const indices = [];
                    const patternLen = pattern.length;
                    while((index = text.indexOf(pattern, location)) > -1){
                        location = index + patternLen;
                        indices.push([
                            index,
                            location - 1
                        ]);
                    }
                    const isMatch = !!indices.length;
                    return {
                        isMatch,
                        score: isMatch ? 0 : 1,
                        indices
                    };
                }
            })
    },
    {
        type: "prefix-exact",
        multiRegex: /^\^"(.*)"$/,
        singleRegex: /^\^(.*)$/,
        create: (pattern)=>({
                type: "prefix-exact",
                search (text) {
                    const isMatch = text.startsWith(pattern);
                    return {
                        isMatch,
                        score: isMatch ? 0 : 1,
                        indices: [
                            0,
                            pattern.length - 1
                        ]
                    };
                }
            })
    },
    {
        type: "inverse-prefix-exact",
        multiRegex: /^!\^"(.*)"$/,
        singleRegex: /^!\^(.*)$/,
        create: (pattern)=>({
                type: "inverse-prefix-exact",
                search (text) {
                    const isMatch = !text.startsWith(pattern);
                    return {
                        isMatch,
                        score: isMatch ? 0 : 1,
                        indices: [
                            0,
                            text.length - 1
                        ]
                    };
                }
            })
    },
    {
        type: "inverse-suffix-exact",
        multiRegex: /^!"(.*)"\$$/,
        singleRegex: /^!(.*)\$$/,
        create: (pattern)=>({
                type: "inverse-suffix-exact",
                search (text) {
                    const isMatch = !text.endsWith(pattern);
                    return {
                        isMatch,
                        score: isMatch ? 0 : 1,
                        indices: [
                            0,
                            text.length - 1
                        ]
                    };
                }
            })
    },
    {
        type: "suffix-exact",
        multiRegex: /^"(.*)"\$$/,
        singleRegex: /^(.*)\$$/,
        create: (pattern)=>({
                type: "suffix-exact",
                search (text) {
                    const isMatch = text.endsWith(pattern);
                    return {
                        isMatch,
                        score: isMatch ? 0 : 1,
                        indices: [
                            text.length - pattern.length,
                            text.length - 1
                        ]
                    };
                }
            })
    },
    {
        type: "inverse-exact",
        multiRegex: /^!"(.*)"$/,
        singleRegex: /^!(.*)$/,
        create: (pattern)=>({
                type: "inverse-exact",
                search (text) {
                    const isMatch = text.indexOf(pattern) === -1;
                    return {
                        isMatch,
                        score: isMatch ? 0 : 1,
                        indices: [
                            0,
                            text.length - 1
                        ]
                    };
                }
            })
    },
    {
        type: "fuzzy",
        multiRegex: /^"(.*)"$/,
        singleRegex: /^(.*)$/,
        create: (pattern, options = {})=>{
            const bitap = new BitapSearch(pattern, {
                location: options.location ?? Config.location,
                threshold: options.threshold ?? Config.threshold,
                distance: options.distance ?? Config.distance,
                includeMatches: options.includeMatches ?? Config.includeMatches,
                findAllMatches: options.findAllMatches ?? Config.findAllMatches,
                minMatchCharLength: options.minMatchCharLength ?? Config.minMatchCharLength,
                isCaseSensitive: options.isCaseSensitive ?? Config.isCaseSensitive,
                ignoreDiacritics: options.ignoreDiacritics ?? Config.ignoreDiacritics,
                ignoreLocation: options.ignoreLocation ?? Config.ignoreLocation
            });
            return {
                type: "fuzzy",
                search (text) {
                    return bitap.searchIn(text);
                }
            };
        }
    }
];
//#endregion
//#region src/search/extended/parseQuery.ts
const matchersLen = matchers.length;
const ESCAPED_PIPE = "\0";
const OR_TOKEN = "|";
function tokenize(pattern) {
    const tokens = [];
    const len = pattern.length;
    let i = 0;
    while(i < len){
        while(i < len && pattern[i] === " ")i++;
        if (i >= len) break;
        let j = i;
        while(j < len && pattern[j] !== " " && pattern[j] !== "\"")j++;
        if (j < len && pattern[j] === "\"") {
            j++;
            while(j < len){
                if (pattern[j] === "\"") {
                    const next = j + 1;
                    if (next >= len || pattern[next] === " ") {
                        j++;
                        break;
                    }
                    if (pattern[next] === "$" && (next + 1 >= len || pattern[next + 1] === " ")) {
                        j += 2;
                        break;
                    }
                }
                j++;
            }
            tokens.push(pattern.substring(i, j));
            i = j;
        } else {
            while(j < len && pattern[j] !== " ")j++;
            tokens.push(pattern.substring(i, j));
            i = j;
        }
    }
    return tokens;
}
function getMatch(pattern, exp) {
    const matches = pattern.match(exp);
    return matches ? matches[1] : null;
}
function parseQuery(pattern, options = {}) {
    return pattern.replace(/\\\|/g, ESCAPED_PIPE).split(OR_TOKEN).map((item)=>{
        const query = tokenize(item.replace(/\u0000/g, "|").trim()).filter((item)=>item && !!item.trim());
        const results = [];
        for(let i = 0, len = query.length; i < len; i += 1){
            const queryItem = query[i];
            let found = false;
            let idx = -1;
            while(!found && ++idx < matchersLen){
                const def = matchers[idx];
                const token = getMatch(queryItem, def.multiRegex);
                if (token) {
                    results.push(def.create(token, options));
                    found = true;
                }
            }
            if (found) continue;
            idx = -1;
            while(++idx < matchersLen){
                const def = matchers[idx];
                const token = getMatch(queryItem, def.singleRegex);
                if (token) {
                    results.push(def.create(token, options));
                    break;
                }
            }
        }
        return results;
    });
}
//#endregion
//#region src/search/extended/index.ts
var ExtendedSearch = class {
    constructor(pattern, { isCaseSensitive = Config.isCaseSensitive, ignoreDiacritics = Config.ignoreDiacritics, includeMatches = Config.includeMatches, minMatchCharLength = Config.minMatchCharLength, ignoreLocation = Config.ignoreLocation, findAllMatches = Config.findAllMatches, location = Config.location, threshold = Config.threshold, distance = Config.distance } = {}){
        this.query = null;
        this.options = {
            isCaseSensitive,
            ignoreDiacritics,
            includeMatches,
            minMatchCharLength,
            findAllMatches,
            ignoreLocation,
            location,
            threshold,
            distance
        };
        pattern = isCaseSensitive ? pattern : pattern.toLowerCase();
        pattern = ignoreDiacritics ? stripDiacritics(pattern) : pattern;
        this.pattern = pattern;
        this.query = parseQuery(this.pattern, this.options);
    }
    static condition(_, options) {
        return options.useExtendedSearch;
    }
    searchIn(text) {
        const query = this.query;
        if (!query) return {
            isMatch: false,
            score: 1
        };
        const { includeMatches, isCaseSensitive, ignoreDiacritics } = this.options;
        text = isCaseSensitive ? text : text.toLowerCase();
        text = ignoreDiacritics ? stripDiacritics(text) : text;
        let numMatches = 0;
        const allIndices = [];
        let totalScore = 0;
        let hasInverse = false;
        for(let i = 0, qLen = query.length; i < qLen; i += 1){
            const searchers = query[i];
            allIndices.length = 0;
            numMatches = 0;
            hasInverse = false;
            for(let j = 0, pLen = searchers.length; j < pLen; j += 1){
                const matcher = searchers[j];
                const { isMatch, indices, score } = matcher.search(text);
                if (isMatch) {
                    numMatches += 1;
                    totalScore += score;
                    if (isInverse(matcher.type)) hasInverse = true;
                    if (includeMatches) if (MULTI_MATCH_TYPES.has(matcher.type)) allIndices.push(...indices);
                    else allIndices.push(indices);
                } else {
                    totalScore = 0;
                    numMatches = 0;
                    allIndices.length = 0;
                    hasInverse = false;
                    break;
                }
            }
            if (numMatches) {
                const result = {
                    isMatch: true,
                    score: totalScore / numMatches
                };
                if (hasInverse) result.hasInverse = true;
                if (includeMatches) result.indices = mergeIndices(allIndices);
                return result;
            }
        }
        return {
            isMatch: false,
            score: 1
        };
    }
};
//#endregion
//#region src/core/register.ts
const registeredSearchers = [];
function register(...args) {
    registeredSearchers.push(...args);
}
function createSearcher(pattern, options) {
    for(let i = 0, len = registeredSearchers.length; i < len; i += 1){
        const searcherClass = registeredSearchers[i];
        if (searcherClass.condition(pattern, options)) return new searcherClass(pattern, options);
    }
    return new BitapSearch(pattern, options);
}
//#endregion
//#region src/core/queryParser.ts
const LogicalOperator = {
    AND: "$and",
    OR: "$or"
};
const KeyType = {
    PATH: "$path",
    PATTERN: "$val"
};
const isExpression = (query)=>!!(query[LogicalOperator.AND] || query[LogicalOperator.OR]);
const isPath = (query)=>!!query[KeyType.PATH];
const isLeaf = (query)=>!isArray(query) && isObject(query) && !isExpression(query);
const convertToExplicit = (query)=>({
        [LogicalOperator.AND]: Object.keys(query).map((key)=>({
                [key]: query[key]
            }))
    });
function parse(query, options, { auto = true } = {}) {
    const next = (query)=>{
        if (isString(query)) {
            const obj = {
                keyId: null,
                pattern: query
            };
            if (auto) obj.searcher = createSearcher(query, options);
            return obj;
        }
        const keys = Object.keys(query);
        const isQueryPath = isPath(query);
        if (!isQueryPath && keys.length > 1 && !isExpression(query)) return next(convertToExplicit(query));
        if (isLeaf(query)) {
            const key = isQueryPath ? query[KeyType.PATH] : keys[0];
            const pattern = isQueryPath ? query[KeyType.PATTERN] : query[key];
            if (!isString(pattern)) throw new Error(LOGICAL_SEARCH_INVALID_QUERY_FOR_KEY(key));
            const obj = {
                keyId: createKeyId(key),
                pattern
            };
            if (auto) obj.searcher = createSearcher(pattern, options);
            return obj;
        }
        const node = {
            children: [],
            operator: keys[0]
        };
        keys.forEach((key)=>{
            const value = query[key];
            if (isArray(value)) value.forEach((item)=>{
                node.children.push(next(item));
            });
        });
        return node;
    };
    if (!isExpression(query)) query = convertToExplicit(query);
    return next(query);
}
//#endregion
//#region src/core/computeScore.ts
function computeScoreSingle(matches, { ignoreFieldNorm = Config.ignoreFieldNorm }) {
    let totalScore = 1;
    matches.forEach(({ key, norm, score })=>{
        const weight = key ? key.weight : null;
        totalScore *= Math.pow(score === 0 && weight ? Number.EPSILON : score, (weight || 1) * (ignoreFieldNorm ? 1 : norm));
    });
    return totalScore;
}
function computeScore(results, { ignoreFieldNorm = Config.ignoreFieldNorm }) {
    results.forEach((result)=>{
        result.score = computeScoreSingle(result.matches, {
            ignoreFieldNorm
        });
    });
}
//#endregion
//#region src/tools/MaxHeap.ts
var MaxHeap = class {
    constructor(limit, comparator){
        this.limit = limit;
        this.heap = [];
        this.comparator = comparator;
    }
    get size() {
        return this.heap.length;
    }
    insert(item) {
        if (this.size < this.limit) {
            this.heap.push(item);
            this._bubbleUp(this.size - 1);
        } else if (this.comparator(item, this.heap[0]) < 0) {
            this.heap[0] = item;
            this._sinkDown(0);
        }
    }
    extractSorted() {
        return this.heap.sort(this.comparator);
    }
    _bubbleUp(i) {
        const heap = this.heap;
        while(i > 0){
            const parent = i - 1 >> 1;
            if (this.comparator(heap[i], heap[parent]) <= 0) break;
            const tmp = heap[i];
            heap[i] = heap[parent];
            heap[parent] = tmp;
            i = parent;
        }
    }
    _sinkDown(i) {
        const heap = this.heap;
        const len = heap.length;
        let largest = i;
        do {
            i = largest;
            const left = 2 * i + 1;
            const right = 2 * i + 2;
            if (left < len && this.comparator(heap[left], heap[largest]) > 0) largest = left;
            if (right < len && this.comparator(heap[right], heap[largest]) > 0) largest = right;
            if (largest !== i) {
                const tmp = heap[i];
                heap[i] = heap[largest];
                heap[largest] = tmp;
            }
        }while (largest !== i)
    }
};
//#endregion
//#region src/core/formatMatches.ts
function formatMatches(result) {
    const matches = [];
    result.matches.forEach((match)=>{
        if (!isDefined(match.indices) || !match.indices.length) return;
        const obj = {
            indices: match.indices,
            value: match.value
        };
        if (match.key) obj.key = match.key.id;
        if (match.idx > -1) obj.refIndex = match.idx;
        matches.push(obj);
    });
    return matches;
}
//#endregion
//#region src/core/format.ts
function format(results, docs, { includeMatches = Config.includeMatches, includeScore = Config.includeScore } = {}) {
    return results.map((result)=>{
        const { idx } = result;
        const data = {
            item: docs[idx],
            refIndex: idx
        };
        if (includeMatches) data.matches = formatMatches(result);
        if (includeScore) data.score = result.score;
        return data;
    });
}
//#endregion
//#region src/search/token/analyzer.ts
const DEFAULT_TOKEN = /[\p{L}\p{M}\p{N}_]+/gu;
const warned = /* @__PURE__ */ new WeakSet();
function warnNonGlobal(regex) {
    if (!warned.has(regex)) {
        warned.add(regex);
        console.warn(`[Fuse] tokenize regex ${regex} lacks the global flag; only the first match per text will be returned. Add the 'g' flag.`);
    }
}
function resolveTokenize(tokenize) {
    if (typeof tokenize === "function") {
        let validated = false;
        return (text)=>{
            const result = tokenize(text);
            if (!validated) {
                validated = true;
                if (!Array.isArray(result) || result.some((t)=>typeof t !== "string")) throw new Error(`[Fuse] tokenize function must return string[]; received ${Array.isArray(result) ? "array containing non-strings" : typeof result}.`);
            }
            return result;
        };
    }
    if (tokenize instanceof RegExp) {
        if (!tokenize.global) warnNonGlobal(tokenize);
        return (text)=>text.match(tokenize) || [];
    }
    return (text)=>text.match(DEFAULT_TOKEN) || [];
}
function createAnalyzer({ isCaseSensitive = false, ignoreDiacritics = false, tokenize } = {}) {
    const tokenizeFn = resolveTokenize(tokenize);
    return {
        tokenize (text) {
            if (!isCaseSensitive) text = text.toLowerCase();
            if (ignoreDiacritics) text = stripDiacritics(text);
            return tokenizeFn(text);
        }
    };
}
//#endregion
//#region src/search/token/index.ts
const MAX_MASK_TERMS = 31;
var TokenSearch = class {
    static condition(_, options) {
        return options.useTokenSearch;
    }
    constructor(pattern, options){
        this.options = options;
        this.analyzer = createAnalyzer({
            isCaseSensitive: options.isCaseSensitive,
            ignoreDiacritics: options.ignoreDiacritics,
            tokenize: options.tokenize
        });
        const queryTerms = this.analyzer.tokenize(pattern);
        const { df, fieldCount } = options._invertedIndex;
        this.termSearchers = [];
        this.idfWeights = [];
        for (const term of queryTerms){
            this.termSearchers.push(new BitapSearch(term, {
                location: options.location,
                threshold: options.threshold,
                distance: options.distance,
                includeMatches: options.includeMatches,
                findAllMatches: options.findAllMatches,
                minMatchCharLength: options.minMatchCharLength,
                isCaseSensitive: options.isCaseSensitive,
                ignoreDiacritics: options.ignoreDiacritics,
                ignoreLocation: true
            }));
            const docFreq = df.get(term) || 0;
            const idf = Math.log(1 + (fieldCount - docFreq + .5) / (docFreq + .5));
            this.idfWeights.push(idf);
        }
        this.combineAll = options.tokenMatch === "all";
        this.numTerms = this.termSearchers.length;
        this.useMask = this.numTerms <= 31;
    }
    searchIn(text) {
        if (!this.termSearchers.length) return {
            isMatch: false,
            score: 1
        };
        const allIndices = [];
        let weightedScore = 0;
        let maxPossibleScore = 0;
        let matchedCount = 0;
        let matchedMask = 0;
        const matchedTerms = this.combineAll && !this.useMask ? /* @__PURE__ */ new Set() : null;
        for(let i = 0; i < this.termSearchers.length; i++){
            const result = this.termSearchers[i].searchIn(text);
            const idf = this.idfWeights[i];
            maxPossibleScore += idf;
            if (result.isMatch) {
                matchedCount++;
                weightedScore += idf * (1 - result.score);
                if (result.indices) allIndices.push(...result.indices);
                if (this.combineAll) if (this.useMask) matchedMask |= 1 << i;
                else matchedTerms.add(i);
            }
        }
        if (matchedCount === 0) return {
            isMatch: false,
            score: 1
        };
        const normalized = maxPossibleScore > 0 ? 1 - weightedScore / maxPossibleScore : 0;
        const searchResult = {
            isMatch: true,
            score: Math.max(.001, normalized)
        };
        if (this.options.includeMatches && allIndices.length) searchResult.indices = mergeIndices(allIndices);
        if (this.combineAll) {
            if (this.useMask) searchResult.matchedMask = matchedMask;
            else searchResult.matchedTerms = matchedTerms;
            searchResult.termCount = this.numTerms;
        }
        return searchResult;
    }
};
//#endregion
//#region src/search/token/InvertedIndex.ts
function addField(index, text, docIdx, analyzer) {
    const tokens = analyzer.tokenize(text);
    if (!tokens.length) return;
    index.fieldCount++;
    index.docFieldCount.set(docIdx, (index.docFieldCount.get(docIdx) || 0) + 1);
    const distinctTerms = new Set(tokens);
    let perDocTerms = index.docTermFieldHits.get(docIdx);
    if (!perDocTerms) {
        perDocTerms = /* @__PURE__ */ new Map();
        index.docTermFieldHits.set(docIdx, perDocTerms);
    }
    for (const term of distinctTerms){
        perDocTerms.set(term, (perDocTerms.get(term) || 0) + 1);
        index.df.set(term, (index.df.get(term) || 0) + 1);
    }
}
function ingestRecord(index, record, keyCount, analyzer) {
    const { i: docIdx, v, $: fields } = record;
    if (v !== void 0) {
        addField(index, v, docIdx, analyzer);
        return;
    }
    if (!fields) return;
    for(let keyIdx = 0; keyIdx < keyCount; keyIdx++){
        const value = fields[keyIdx];
        if (!value) continue;
        if (Array.isArray(value)) for (const sub of value)addField(index, sub.v, docIdx, analyzer);
        else addField(index, value.v, docIdx, analyzer);
    }
}
function buildInvertedIndex(records, keyCount, analyzer) {
    const index = {
        fieldCount: 0,
        df: /* @__PURE__ */ new Map(),
        docFieldCount: /* @__PURE__ */ new Map(),
        docTermFieldHits: /* @__PURE__ */ new Map()
    };
    for (const record of records)ingestRecord(index, record, keyCount, analyzer);
    return index;
}
function addToInvertedIndex(index, record, keyCount, analyzer) {
    ingestRecord(index, record, keyCount, analyzer);
}
function removeFromInvertedIndex(index, docIdx) {
    const fieldCount = index.docFieldCount.get(docIdx);
    if (fieldCount === void 0) return;
    index.fieldCount -= fieldCount;
    index.docFieldCount.delete(docIdx);
    const perDocTerms = index.docTermFieldHits.get(docIdx);
    if (!perDocTerms) return;
    for (const [term, hits] of perDocTerms){
        const next = (index.df.get(term) || 0) - hits;
        if (next <= 0) index.df.delete(term);
        else index.df.set(term, next);
    }
    index.docTermFieldHits.delete(docIdx);
}
function removeAndShiftInvertedIndex(index, removedIndices) {
    if (removedIndices.length === 0) return;
    const sorted = Array.from(new Set(removedIndices)).sort((a, b)=>a - b);
    for (const idx of sorted)removeFromInvertedIndex(index, idx);
    const shift = (oldIdx)=>{
        let lo = 0;
        let hi = sorted.length;
        while(lo < hi){
            const mid = lo + hi >>> 1;
            if (sorted[mid] < oldIdx) lo = mid + 1;
            else hi = mid;
        }
        return oldIdx - lo;
    };
    const firstRemoved = sorted[0];
    const shiftedDocFieldCount = /* @__PURE__ */ new Map();
    for (const [oldKey, count] of index.docFieldCount)shiftedDocFieldCount.set(oldKey > firstRemoved ? shift(oldKey) : oldKey, count);
    index.docFieldCount = shiftedDocFieldCount;
    const shiftedDocTermFieldHits = /* @__PURE__ */ new Map();
    for (const [oldKey, terms] of index.docTermFieldHits)shiftedDocTermFieldHits.set(oldKey > firstRemoved ? shift(oldKey) : oldKey, terms);
    index.docTermFieldHits = shiftedDocTermFieldHits;
}
//#endregion
//#region src/core/index.ts
var Fuse = class {
    constructor(docs, options, index){
        this.options = {
            ...Config,
            ...options
        };
        if (this.options.useExtendedSearch && false) ;
        if (this.options.useTokenSearch && false) ;
        this._keyStore = new KeyStore(this.options.keys);
        this._docs = docs;
        this._myIndex = null;
        this._invertedIndex = null;
        this.setCollection(docs, index);
        this._lastQuery = null;
        this._lastSearcher = null;
    }
    _getSearcher(query) {
        if (this._lastQuery === query) return this._lastSearcher;
        const searcher = createSearcher(query, this._invertedIndex ? {
            ...this.options,
            _invertedIndex: this._invertedIndex
        } : this.options);
        this._lastQuery = query;
        this._lastSearcher = searcher;
        return searcher;
    }
    setCollection(docs, index) {
        this._docs = docs;
        if (index && !(index instanceof FuseIndex)) throw new Error(INCORRECT_INDEX_TYPE);
        this._myIndex = index || createIndex(this.options.keys, this._docs, {
            getFn: this.options.getFn,
            fieldNormWeight: this.options.fieldNormWeight
        });
        if (this.options.useTokenSearch) {
            const analyzer = createAnalyzer({
                isCaseSensitive: this.options.isCaseSensitive,
                ignoreDiacritics: this.options.ignoreDiacritics,
                tokenize: this.options.tokenize
            });
            this._invertedIndex = buildInvertedIndex(this._myIndex.records, this._myIndex.keys.length, analyzer);
        }
        this._invalidateSearcherCache();
    }
    add(doc) {
        if (!isDefined(doc)) return;
        this._docs.push(doc);
        const record = this._myIndex.add(doc, this._docs.length - 1);
        if (this._invertedIndex && record) {
            const analyzer = createAnalyzer({
                isCaseSensitive: this.options.isCaseSensitive,
                ignoreDiacritics: this.options.ignoreDiacritics,
                tokenize: this.options.tokenize
            });
            addToInvertedIndex(this._invertedIndex, record, this._myIndex.keys.length, analyzer);
        }
        this._invalidateSearcherCache();
    }
    remove(predicate = ()=>false) {
        const results = [];
        const indicesToRemove = [];
        for(let i = 0, len = this._docs.length; i < len; i += 1)if (predicate(this._docs[i], i)) {
            results.push(this._docs[i]);
            indicesToRemove.push(i);
        }
        if (indicesToRemove.length) {
            if (this._invertedIndex) removeAndShiftInvertedIndex(this._invertedIndex, indicesToRemove);
            const toRemove = new Set(indicesToRemove);
            this._docs = this._docs.filter((_, i)=>!toRemove.has(i));
            this._myIndex.removeAll(indicesToRemove);
            this._invalidateSearcherCache();
        }
        return results;
    }
    removeAt(idx) {
        if (!Number.isInteger(idx) || idx < 0 || idx >= this._docs.length) throw new Error(INVALID_DOC_INDEX);
        if (this._invertedIndex) removeAndShiftInvertedIndex(this._invertedIndex, [
            idx
        ]);
        const doc = this._docs.splice(idx, 1)[0];
        this._myIndex.removeAt(idx);
        this._invalidateSearcherCache();
        return doc;
    }
    _invalidateSearcherCache() {
        this._lastQuery = null;
        this._lastSearcher = null;
    }
    getIndex() {
        return this._myIndex;
    }
    _normalizedKeys() {
        return this._myIndex.keys.map((key)=>this._keyStore.get(key.id) || key);
    }
    search(query, options) {
        const { limit = -1 } = options || {};
        const { includeMatches, includeScore, shouldSort, sortFn, ignoreFieldNorm } = this.options;
        if (isString(query) && !query.trim()) {
            let docs = this._docs.map((item, idx)=>({
                    item,
                    refIndex: idx
                }));
            if (isNumber(limit) && limit > -1) docs = docs.slice(0, limit);
            return docs;
        }
        const useHeap = shouldSort && isNumber(limit) && limit > 0 && isString(query);
        const comparator = sortFn;
        const stable = (a, b)=>comparator(a, b) || a.idx - b.idx;
        let results;
        if (useHeap) {
            const heap = new MaxHeap(limit, stable);
            if (isString(this._docs[0])) this._searchStringList(query, {
                heap,
                ignoreFieldNorm
            });
            else this._searchObjectList(query, {
                heap,
                ignoreFieldNorm
            });
            results = heap.extractSorted();
        } else {
            results = isString(query) ? isString(this._docs[0]) ? this._searchStringList(query) : this._searchObjectList(query) : this._searchLogical(query);
            computeScore(results, {
                ignoreFieldNorm
            });
            if (shouldSort) results.sort(isString(query) ? stable : comparator);
            if (isNumber(limit) && limit > -1) results = results.slice(0, limit);
        }
        return format(results, this._docs, {
            includeMatches,
            includeScore
        });
    }
    _searchStringList(query, { heap, ignoreFieldNorm } = {}) {
        const searcher = this._getSearcher(query);
        const requireAllTokens = this.options.useTokenSearch && this.options.tokenMatch === "all";
        const { records } = this._myIndex;
        const results = heap ? null : [];
        records.forEach(({ v: text, i: idx, n: norm })=>{
            if (!isDefined(text)) return;
            const searchResult = searcher.searchIn(text);
            if (searchResult.isMatch) {
                const match = {
                    score: searchResult.score,
                    value: text,
                    norm,
                    indices: searchResult.indices
                };
                if (requireAllTokens) {
                    match.matchedMask = searchResult.matchedMask;
                    match.matchedTerms = searchResult.matchedTerms;
                    match.termCount = searchResult.termCount;
                }
                const matches = [
                    match
                ];
                if (!requireAllTokens || this._coversAllTokens(matches)) {
                    const result = {
                        item: text,
                        idx,
                        matches
                    };
                    if (heap) {
                        result.score = computeScoreSingle(result.matches, {
                            ignoreFieldNorm
                        });
                        heap.insert(result);
                    } else results.push(result);
                }
            }
        });
        return results;
    }
    _searchLogical(query) {
        const expression = parse(query, this.options);
        const keys = this._normalizedKeys();
        const evaluate = (node, item, idx)=>{
            if (!("children" in node)) {
                const { keyId, searcher } = node;
                let matches;
                if (keyId === null) {
                    matches = [];
                    keys.forEach((key, keyIndex)=>{
                        matches.push(...this._findMatches({
                            key,
                            value: item[keyIndex],
                            searcher
                        }));
                    });
                } else matches = this._findMatches({
                    key: this._keyStore.get(keyId),
                    value: this._myIndex.getValueForItemAtKeyId(item, keyId),
                    searcher
                });
                if (matches && matches.length) return [
                    {
                        idx,
                        item,
                        matches
                    }
                ];
                return [];
            }
            const { children, operator } = node;
            const res = [];
            for(let i = 0, len = children.length; i < len; i += 1){
                const child = children[i];
                const result = evaluate(child, item, idx);
                if (result.length) res.push(...result);
                else if (operator === LogicalOperator.AND) return [];
            }
            return res;
        };
        const records = this._myIndex.records;
        const resultMap = /* @__PURE__ */ new Map();
        const results = [];
        records.forEach(({ $: item, i: idx })=>{
            if (isDefined(item)) {
                const expResults = evaluate(expression, item, idx);
                if (expResults.length) {
                    if (!resultMap.has(idx)) {
                        resultMap.set(idx, {
                            idx,
                            item,
                            matches: []
                        });
                        results.push(resultMap.get(idx));
                    }
                    expResults.forEach(({ matches })=>{
                        resultMap.get(idx).matches.push(...matches);
                    });
                }
            }
        });
        return results;
    }
    _searchObjectList(query, { heap, ignoreFieldNorm } = {}) {
        const searcher = this._getSearcher(query);
        const requireAllTokens = this.options.useTokenSearch && this.options.tokenMatch === "all";
        const { records } = this._myIndex;
        const keys = this._normalizedKeys();
        const results = heap ? null : [];
        records.forEach(({ $: item, i: idx })=>{
            if (!isDefined(item)) return;
            const matches = [];
            let anyKeyFailed = false;
            let hasInverse = false;
            keys.forEach((key, keyIndex)=>{
                const keyMatches = this._findMatches({
                    key,
                    value: item[keyIndex],
                    searcher
                });
                if (keyMatches.length) {
                    matches.push(...keyMatches);
                    if (keyMatches[0].hasInverse) hasInverse = true;
                } else anyKeyFailed = true;
            });
            if (hasInverse && anyKeyFailed) return;
            if (matches.length && (!requireAllTokens || this._coversAllTokens(matches))) {
                const result = {
                    idx,
                    item,
                    matches
                };
                if (heap) {
                    result.score = computeScoreSingle(result.matches, {
                        ignoreFieldNorm
                    });
                    heap.insert(result);
                } else results.push(result);
            }
        });
        return results;
    }
    _findMatches({ key, value, searcher }) {
        if (!isDefined(value)) return [];
        const matches = [];
        if (isArray(value)) value.forEach(({ v: text, i: idx, n: norm })=>{
            if (!isDefined(text)) return;
            const searchResult = searcher.searchIn(text);
            if (searchResult.isMatch) {
                const match = {
                    score: searchResult.score,
                    key,
                    value: text,
                    idx,
                    norm,
                    indices: searchResult.indices,
                    hasInverse: searchResult.hasInverse
                };
                if (searchResult.termCount !== void 0) {
                    match.matchedMask = searchResult.matchedMask;
                    match.matchedTerms = searchResult.matchedTerms;
                    match.termCount = searchResult.termCount;
                }
                matches.push(match);
            }
        });
        else {
            const { v: text, n: norm } = value;
            const searchResult = searcher.searchIn(text);
            if (searchResult.isMatch) {
                const match = {
                    score: searchResult.score,
                    key,
                    value: text,
                    norm,
                    indices: searchResult.indices,
                    hasInverse: searchResult.hasInverse
                };
                if (searchResult.termCount !== void 0) {
                    match.matchedMask = searchResult.matchedMask;
                    match.matchedTerms = searchResult.matchedTerms;
                    match.termCount = searchResult.termCount;
                }
                matches.push(match);
            }
        }
        return matches;
    }
    _coversAllTokens(matches) {
        const termCount = matches.length ? matches[0].termCount : void 0;
        if (termCount === void 0) return true;
        if (termCount <= 31) {
            let coverage = 0;
            for(let i = 0; i < matches.length; i++)coverage |= matches[i].matchedMask || 0;
            return coverage === 2 ** termCount - 1;
        }
        const coverage = /* @__PURE__ */ new Set();
        for(let i = 0; i < matches.length; i++){
            const terms = matches[i].matchedTerms;
            if (terms) for (const t of terms)coverage.add(t);
        }
        return coverage.size === termCount;
    }
};
//#endregion
//#region src/entry.ts
Fuse.version = "7.5.0";
Fuse.createIndex = createIndex;
Fuse.parseIndex = parseIndex;
Fuse.config = Config;
Fuse.match = function(pattern, text, options) {
    if (options && options.useTokenSearch) throw new Error(FUSE_MATCH_TOKEN_SEARCH_UNSUPPORTED);
    return createSearcher(pattern, {
        ...Config,
        ...options
    }).searchIn(text);
};
Fuse.parseQuery = parse;
register(ExtendedSearch);
register(TokenSearch);
Fuse.use = function(...plugins) {
    plugins.forEach((plugin)=>register(plugin));
};
var entry_default = Fuse;
;
}),"[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>ArrowUpRight
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const ArrowUpRight = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("ArrowUpRight", [
    [
        "path",
        {
            d: "M7 7h10v10",
            key: "1tivn9"
        }
    ],
    [
        "path",
        {
            d: "M7 17 17 7",
            key: "1vkiza"
        }
    ]
]);
;
}),"[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-client] (ecmascript) <export default as ArrowUpRight>",((__turbopack_context__) => {


__turbopack_context__.s([
    "ArrowUpRight",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-client] (ecmascript)");
}),"[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Check
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const Check = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("Check", [
    [
        "path",
        {
            d: "M20 6 9 17l-5-5",
            key: "1gmf2c"
        }
    ]
]);
;
}),"[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript) <export default as Check>",((__turbopack_context__) => {


__turbopack_context__.s([
    "Check",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript)");
}),"[project]/node_modules/lucide-react/dist/esm/icons/copy.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Copy
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const Copy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("Copy", [
    [
        "rect",
        {
            width: "14",
            height: "14",
            x: "8",
            y: "8",
            rx: "2",
            ry: "2",
            key: "17jyea"
        }
    ],
    [
        "path",
        {
            d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
            key: "zix9uf"
        }
    ]
]);
;
}),"[project]/node_modules/lucide-react/dist/esm/icons/copy.js [app-client] (ecmascript) <export default as Copy>",((__turbopack_context__) => {


__turbopack_context__.s([
    "Copy",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/copy.js [app-client] (ecmascript)");
}),"[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Search
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const Search = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("Search", [
    [
        "circle",
        {
            cx: "11",
            cy: "11",
            r: "8",
            key: "4ej97u"
        }
    ],
    [
        "path",
        {
            d: "m21 21-4.3-4.3",
            key: "1qie3q"
        }
    ]
]);
;
}),"[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>",((__turbopack_context__) => {


__turbopack_context__.s([
    "Search",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript)");
}),"[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>X
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/createLucideIcon.js [app-client] (ecmascript)");
;
const X = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$createLucideIcon$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])("X", [
    [
        "path",
        {
            d: "M18 6 6 18",
            key: "1bl5f8"
        }
    ],
    [
        "path",
        {
            d: "m6 6 12 12",
            key: "d8bk6v"
        }
    ]
]);
;
}),"[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>",((__turbopack_context__) => {


__turbopack_context__.s([
    "X",
    ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript)");
}),"[project]/src/components/copy-code-button.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CopyCodeButton",
    ()=>CopyCodeButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/copy.js [app-client] (ecmascript) <export default as Copy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.js [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next-intl/dist/esm/development/react-client/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ui/button.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function CopyCodeButton({ code }) {
    _s();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useTranslations"])("home");
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("idle");
    async function copyCode() {
        try {
            await navigator.clipboard.writeText(code);
            setStatus("success");
        } catch  {
            setStatus("error");
        }
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                "aria-label": t("copyCode"),
                className: "h-10 gap-2 px-3",
                onClick: copyCode,
                size: "sm",
                variant: "secondary",
                children: [
                    status === "success" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                        "aria-hidden": "true",
                        size: 15
                    }, void 0, false, {
                        fileName: "[project]/src/components/copy-code-button.tsx",
                        lineNumber: 31,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$copy$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Copy$3e$__["Copy"], {
                        "aria-hidden": "true",
                        size: 15
                    }, void 0, false, {
                        fileName: "[project]/src/components/copy-code-button.tsx",
                        lineNumber: 33,
                        columnNumber: 11
                    }, this),
                    t("copyCode")
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/copy-code-button.tsx",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                "aria-live": "polite",
                className: "copy-status",
                role: "status",
                children: status === "success" ? t("copySuccess") : status === "error" ? t("copyError") : ""
            }, void 0, false, {
                fileName: "[project]/src/components/copy-code-button.tsx",
                lineNumber: 37,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/copy-code-button.tsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
_s(CopyCodeButton, "SzizV8f2iZ/X6oVnaAs4k9hls6Y=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useTranslations"]
    ];
});
_c = CopyCodeButton;
var _c;
__turbopack_context__.k.register(_c, "CopyCodeButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/reveal-grid.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "RevealGrid",
    ()=>RevealGrid
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
function RevealGrid({ children, className }) {
    _s();
    const gridRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RevealGrid.useEffect": ()=>{
            const grid = gridRef.current;
            if (!grid || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                return;
            }
            grid.classList.add("reveal-ready");
            const observer = new IntersectionObserver({
                "RevealGrid.useEffect": (entries)=>{
                    if (entries.some({
                        "RevealGrid.useEffect": (entry)=>entry.isIntersecting
                    }["RevealGrid.useEffect"])) {
                        grid.classList.add("is-visible");
                        observer.disconnect();
                    }
                }
            }["RevealGrid.useEffect"], {
                threshold: 0.12
            });
            observer.observe(grid);
            return ({
                "RevealGrid.useEffect": ()=>observer.disconnect()
            })["RevealGrid.useEffect"];
        }
    }["RevealGrid.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: className,
        ref: gridRef,
        children: children
    }, void 0, false, {
        fileName: "[project]/src/components/reveal-grid.tsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
_s(RevealGrid, "6IkscvtsCtgQtCC3YQqzNlV0IN8=");
_c = RevealGrid;
var _c;
__turbopack_context__.k.register(_c, "RevealGrid");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/search-box.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SearchBox",
    ()=>SearchBox
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/image-component.js [app-client] (ecmascript) <export Image as default>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js [app-client] (ecmascript) <export default as ArrowUpRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$ADPMk5LB$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__o__as__useLocale$3e$__ = __turbopack_context__.i("[project]/node_modules/use-intl/dist/esm/development/react-ADPMk5LB.js [app-client] (ecmascript) <export o as useLocale>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next-intl/dist/esm/development/react-client/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$navigation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/i18n/navigation.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$search$2d$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/search-input.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/catalog.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/search-data.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
const categoryRoutes = {
    recipes: "/recipes",
    fish: "/animals",
    bugs: "/animals",
    "shore-dwellers": "/animals",
    items: "/items",
    furniture: "/furniture",
    neighbors: "/neighbors",
    codes: "/codes"
};
function getCategoryKey(category) {
    if (category === "fish" || category === "bugs" || category === "shore-dwellers") {
        return "animals";
    }
    return category;
}
function SearchBox() {
    _s();
    const locale = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$ADPMk5LB$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__o__as__useLocale$3e$__["useLocale"])();
    const t = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useTranslations"])("home");
    const tNavigation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useTranslations"])("navigation");
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const results = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SearchBox.useMemo[results]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["searchCatalog"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2d$data$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["searchEntries"], query, 6)
    }["SearchBox.useMemo[results]"], [
        query
    ]);
    const hasQuery = query.trim().length > 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "search-wrap",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$search$2d$input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SearchInput"], {
                clearLabel: tNavigation("clearSearch"),
                id: "planet-search",
                label: t("searchLabel"),
                onQueryChange: setQuery,
                placeholder: t("searchPlaceholder"),
                query: query
            }, void 0, false, {
                fileName: "[project]/src/components/search-box.tsx",
                lineNumber: 45,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                "aria-live": "polite",
                className: "search-feedback",
                role: "status",
                children: hasQuery ? results.length > 0 ? t("searchCount", {
                    count: results.length
                }) : t("searchNoResults") : t("searchEmpty")
            }, void 0, false, {
                fileName: "[project]/src/components/search-box.tsx",
                lineNumber: 53,
                columnNumber: 7
            }, this),
            hasQuery && results.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                "aria-label": t("searchLabel"),
                className: "search-results",
                children: results.map((entry)=>{
                    const categoryKey = getCategoryKey(entry.category);
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$i18n$2f$navigation$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Link"], {
                            "aria-label": t("searchOpenResult", {
                                name: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLocalizedText"])(entry.name, locale),
                                category: tNavigation(categoryKey)
                            }),
                            className: "search-result",
                            href: entry.category === "codes" ? categoryRoutes.codes : `${categoryRoutes[entry.category]}/${entry.slug}`,
                            onClick: ()=>setQuery(""),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$image$2d$component$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__Image__as__default$3e$__["default"], {
                                    alt: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLocalizedText"])(entry.name, locale),
                                    className: "search-result-image",
                                    height: 40,
                                    src: entry.image,
                                    width: 40
                                }, void 0, false, {
                                    fileName: "[project]/src/components/search-box.tsx",
                                    lineNumber: 79,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "search-result-copy",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "search-result-name",
                                            children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalog$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getLocalizedText"])(entry.name, locale)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/search-box.tsx",
                                            lineNumber: 87,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "search-result-category",
                                            children: tNavigation(categoryKey)
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/search-box.tsx",
                                            lineNumber: 90,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/components/search-box.tsx",
                                    lineNumber: 86,
                                    columnNumber: 19
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUpRight$3e$__["ArrowUpRight"], {
                                    "aria-hidden": "true",
                                    className: "search-result-arrow",
                                    size: 15
                                }, void 0, false, {
                                    fileName: "[project]/src/components/search-box.tsx",
                                    lineNumber: 94,
                                    columnNumber: 19
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/search-box.tsx",
                            lineNumber: 66,
                            columnNumber: 17
                        }, this)
                    }, `${entry.category}-${entry.id}`, false, {
                        fileName: "[project]/src/components/search-box.tsx",
                        lineNumber: 65,
                        columnNumber: 15
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/components/search-box.tsx",
                lineNumber: 61,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/search-box.tsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
_s(SearchBox, "4KvjlqaGL/5sgSYMdHvAHq5D3Rg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$use$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$ADPMk5LB$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__o__as__useLocale$3e$__["useLocale"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useTranslations"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$intl$2f$dist$2f$esm$2f$development$2f$react$2d$client$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["useTranslations"]
    ];
});
_c = SearchBox;
var _c;
__turbopack_context__.k.register(_c, "SearchBox");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/components/search-input.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SearchInput",
    ()=>SearchInput
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/search.js [app-client] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.js [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2d$shortcut$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/search-shortcut.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function SearchInput({ id, label, placeholder, clearLabel, query, onQueryChange }) {
    _s();
    const inputRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [isFocused, setIsFocused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SearchInput.useEffect": ()=>{
            function handleKeyDown(event) {
                const target = event.target;
                const targetIsEditable = target instanceof HTMLElement && (target.isContentEditable || target.matches("input, textarea, select"));
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$search$2d$shortcut$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["shouldFocusSearch"])(event, targetIsEditable)) {
                    event.preventDefault();
                    inputRef.current?.focus();
                }
            }
            window.addEventListener("keydown", handleKeyDown);
            return ({
                "SearchInput.useEffect": ()=>window.removeEventListener("keydown", handleKeyDown)
            })["SearchInput.useEffect"];
        }
    }["SearchInput.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                className: "sr-only",
                htmlFor: id,
                children: label
            }, void 0, false, {
                fileName: "[project]/src/components/search-input.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                "aria-label": label,
                className: "search-box",
                onBlur: (event)=>{
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                        setIsFocused(false);
                    }
                },
                onFocus: ()=>setIsFocused(true),
                role: "search",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                        "aria-hidden": "true",
                        size: 18,
                        strokeWidth: 1.8
                    }, void 0, false, {
                        fileName: "[project]/src/components/search-input.tsx",
                        lineNumber: 60,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        "aria-keyshortcuts": "/",
                        autoComplete: "off",
                        className: "search-input",
                        id: id,
                        onChange: (event)=>onQueryChange(event.currentTarget.value),
                        onKeyDown: (event)=>{
                            if (event.key === "Escape") {
                                event.preventDefault();
                                onQueryChange("");
                            }
                        },
                        placeholder: placeholder,
                        ref: inputRef,
                        type: "search",
                        value: query
                    }, void 0, false, {
                        fileName: "[project]/src/components/search-input.tsx",
                        lineNumber: 61,
                        columnNumber: 9
                    }, this),
                    query ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        "aria-label": clearLabel,
                        className: "search-clear",
                        onClick: ()=>onQueryChange(""),
                        type: "button",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                            "aria-hidden": "true",
                            size: 16
                        }, void 0, false, {
                            fileName: "[project]/src/components/search-input.tsx",
                            lineNumber: 85,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/search-input.tsx",
                        lineNumber: 79,
                        columnNumber: 11
                    }, this) : !isFocused && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("kbd", {
                        "aria-hidden": "true",
                        className: "search-shortcut",
                        children: "/"
                    }, void 0, false, {
                        fileName: "[project]/src/components/search-input.tsx",
                        lineNumber: 89,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/search-input.tsx",
                lineNumber: 49,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/search-input.tsx",
        lineNumber: 45,
        columnNumber: 5
    }, this);
}
_s(SearchInput, "6EGGX1jjH+Ll0nEJ2OXOKJuoU3M=");
_c = SearchInput;
var _c;
__turbopack_context__.k.register(_c, "SearchInput");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/catalog.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getLocalizedText",
    ()=>getLocalizedText,
    "searchCatalog",
    ()=>searchCatalog
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fuse$2e$js$2f$dist$2f$fuse$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/fuse.js/dist/fuse.mjs [app-client] (ecmascript)");
;
function getLocalizedText(text, locale) {
    return text[locale] || text.en;
}
function searchCatalog(entries, query, limit = 8) {
    const normalizedQuery = query.trim();
    if (!normalizedQuery) return [];
    const exactMatches = entries.filter((entry)=>{
        const searchableText = [
            ...Object.values(entry.name),
            ...(entry.keywords ?? []).flatMap((keywords)=>Object.values(keywords))
        ];
        return searchableText.some((value)=>value.toLocaleLowerCase().includes(normalizedQuery.toLocaleLowerCase()));
    });
    if (exactMatches.length > 0) {
        return exactMatches.slice(0, limit);
    }
    const fuse = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fuse$2e$js$2f$dist$2f$fuse$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"](entries, {
        includeScore: true,
        threshold: 0.38,
        ignoreLocation: true,
        keys: [
            {
                name: "name.en",
                weight: 1
            },
            {
                name: "name.id",
                weight: 1
            },
            {
                name: "name.ja",
                weight: 1
            },
            {
                name: "description.en",
                weight: 0.4
            },
            {
                name: "description.id",
                weight: 0.4
            },
            {
                name: "description.ja",
                weight: 0.4
            },
            {
                name: "keywords.en",
                weight: 0.8
            },
            {
                name: "keywords.id",
                weight: 0.8
            },
            {
                name: "keywords.ja",
                weight: 0.8
            }
        ]
    });
    return fuse.search(normalizedQuery, {
        limit
    }).map(({ item })=>item);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/search-data.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "searchEntries",
    ()=>searchEntries
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$bugs$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/bugs.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$codes$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/codes.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$fish$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/fish.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$furniture$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/furniture.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$items$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/items.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$neighbors$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/neighbors.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$recipes$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/recipes.json.[json].cjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$shore$2d$dwellers$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/shore-dwellers.json.[json].cjs [app-client] (ecmascript)");
;
;
;
;
;
;
;
;
const image = "/images/placeholder.svg";
const itemNames = new Map(__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$items$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].map((entry)=>[
        entry.id,
        entry.name
    ]));
const searchEntries = [
    ...__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$recipes$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].map((entry)=>({
            ...entry,
            category: "recipes",
            keywords: entry.ingredients.flatMap(({ itemId })=>{
                const itemName = itemNames.get(itemId);
                return itemName ? [
                    itemName
                ] : [];
            })
        })),
    ...__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$fish$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].map((entry)=>({
            ...entry,
            category: "fish"
        })),
    ...__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$bugs$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].map((entry)=>({
            ...entry,
            category: "bugs"
        })),
    ...__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$shore$2d$dwellers$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].map((entry)=>({
            ...entry,
            category: "shore-dwellers"
        })),
    ...__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$items$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].map((entry)=>({
            ...entry,
            category: "items"
        })),
    ...__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$furniture$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].map((entry)=>({
            ...entry,
            category: "furniture"
        })),
    ...__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$neighbors$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].map((entry)=>({
            ...entry,
            category: "neighbors",
            description: entry.role,
            keywords: entry.alias ? [
                {
                    en: entry.alias
                }
            ] : []
        })),
    ...__TURBOPACK__imported__module__$5b$project$5d2f$data$2f$codes$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].map((entry)=>({
            ...entry,
            category: "codes",
            image,
            keywords: [
                {
                    en: entry.code,
                    id: entry.code,
                    ja: entry.code
                }
            ]
        }))
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/src/lib/search-shortcut.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "shouldFocusSearch",
    ()=>shouldFocusSearch
]);
function shouldFocusSearch(event, targetIsEditable) {
    return event.key === "/" && !event.altKey && !event.ctrlKey && !event.metaKey && !targetIsEditable;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]})(),"[project]/data/bugs.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = [
    {
        "id": "bug-01",
        "slug": "lantern-moth",
        "name": {
            "en": "Lantern Moth",
            "id": "Ngengat Lentera",
            "ja": "ランタンガ"
        },
        "description": {
            "en": "Placeholder insect entry. Replace with verified game data.",
            "id": "Contoh data serangga. Ganti dengan data game yang terverifikasi.",
            "ja": "虫の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "bug",
        "rarity": "common",
        "habitat": [
            "glowgrove"
        ],
        "timeOfDay": [
            "night"
        ],
        "weather": [
            "clear"
        ],
        "sellPrice": 8
    },
    {
        "id": "bug-02",
        "slug": "comet-beetle",
        "name": {
            "en": "Comet Beetle",
            "id": "Kumbang Komet",
            "ja": "彗星コガネムシ"
        },
        "description": {
            "en": "Placeholder insect entry. Replace with verified game data.",
            "id": "Contoh data serangga. Ganti dengan data game yang terverifikasi.",
            "ja": "虫の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "bug",
        "rarity": "uncommon",
        "habitat": [
            "windy-bluff"
        ],
        "timeOfDay": [
            "afternoon"
        ],
        "weather": [
            "sunny"
        ],
        "sellPrice": 19
    },
    {
        "id": "bug-03",
        "slug": "dewwing",
        "name": {
            "en": "Dewwing",
            "id": "Sayap Embun",
            "ja": "しずくばね"
        },
        "description": {
            "en": "Placeholder insect entry. Replace with verified game data.",
            "id": "Contoh data serangga. Ganti dengan data game yang terverifikasi.",
            "ja": "虫の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "bug",
        "rarity": "rare",
        "habitat": [
            "cloud-meadow"
        ],
        "timeOfDay": [
            "morning"
        ],
        "weather": [
            "rainy"
        ],
        "sellPrice": 42
    },
    {
        "id": "bug-04",
        "slug": "tiny-starhopper",
        "name": {
            "en": "Tiny Starhopper",
            "id": "Pelompat Bintang Mini",
            "ja": "ちいさな星とび"
        },
        "description": {
            "en": "Placeholder insect entry. Replace with verified game data.",
            "id": "Contoh data serangga. Ganti dengan data game yang terverifikasi.",
            "ja": "虫の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "bug",
        "rarity": "common",
        "habitat": [
            "cloud-meadow"
        ],
        "timeOfDay": [
            "afternoon"
        ],
        "weather": [
            "cloudy"
        ],
        "sellPrice": 6
    },
    {
        "id": "bug-05",
        "slug": "prism-dragonfly",
        "name": {
            "en": "Prism Dragonfly",
            "id": "Capung Prisma",
            "ja": "プリズムトンボ"
        },
        "description": {
            "en": "Placeholder insect entry. Replace with verified game data.",
            "id": "Contoh data serangga. Ganti dengan data game yang terverifikasi.",
            "ja": "虫の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "bug",
        "rarity": "epic",
        "habitat": [
            "glowgrove"
        ],
        "timeOfDay": [
            "night"
        ],
        "weather": [
            "rainy"
        ],
        "sellPrice": 75
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/data/codes.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = [
    {
        "id": "code-ptpl1204",
        "slug": "ptpl1204",
        "name": {
            "en": "PTPL1204",
            "id": "PTPL1204",
            "ja": "PTPL1204"
        },
        "description": {
            "en": "10 Curio Whistles (Limited Banner Currency)",
            "id": "10 Curio Whistles (Mata Uang Banner Terbatas)",
            "ja": "Curio Whistle ×10（限定バナー通貨）"
        },
        "code": "PTPL1204",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-cuptpl1204",
        "slug": "cuptpl1204",
        "name": {
            "en": "CUPTPL1204",
            "id": "CUPTPL1204",
            "ja": "CUPTPL1204"
        },
        "description": {
            "en": "1 Quartz, 10 Stone & 100 Dough",
            "id": "1 Quartz, 10 Stone, dan 100 Dough",
            "ja": "Quartz ×1、Stone ×10、Dough ×100"
        },
        "code": "CUPTPL1204",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-eb6bzw2fk4yv",
        "slug": "eb6bzw2fk4yv",
        "name": {
            "en": "EB6BZW2FK4YV",
            "id": "EB6BZW2FK4YV",
            "ja": "EB6BZW2FK4YV"
        },
        "description": {
            "en": "1 Sea Whistle (Standard Banner Currency) & 60 Lucasprout",
            "id": "1 Sea Whistle (Mata Uang Banner Standar) dan 60 Lucasprout",
            "ja": "Sea Whistle ×1（通常バナー通貨）とLucasprout ×60"
        },
        "code": "EB6BZW2FK4YV",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-ptpl1204cozy",
        "slug": "ptpl1204cozy",
        "name": {
            "en": "PTPL1204COZY",
            "id": "PTPL1204COZY",
            "ja": "PTPL1204COZY"
        },
        "description": {
            "en": "60 Lucasprout",
            "id": "60 Lucasprout",
            "ja": "Lucasprout ×60"
        },
        "code": "PTPL1204COZY",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-ptpl1204smurfs",
        "slug": "ptpl1204smurfs",
        "name": {
            "en": "PTPL1204SMURFS",
            "id": "PTPL1204SMURFS",
            "ja": "PTPL1204SMURFS"
        },
        "description": {
            "en": "100 Dough & 10 Flamewood",
            "id": "100 Dough dan 10 Flamewood",
            "ja": "Dough ×100、Flamewood ×10"
        },
        "code": "PTPL1204SMURFS",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-ptpl1204lifesim",
        "slug": "ptpl1204lifesim",
        "name": {
            "en": "PTPL1204LIFESIM",
            "id": "PTPL1204LIFESIM",
            "ja": "PTPL1204LIFESIM"
        },
        "description": {
            "en": "100 Dough, 10 Broken Wood & 8 Stone",
            "id": "100 Dough, 10 Broken Wood, dan 8 Stone",
            "ja": "Dough ×100、Broken Wood ×10、Stone ×8"
        },
        "code": "PTPL1204LIFESIM",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-ptpl1204chiitan",
        "slug": "ptpl1204chiitan",
        "name": {
            "en": "PTPL1204CHIITAN",
            "id": "PTPL1204CHIITAN",
            "ja": "PTPL1204CHIITAN"
        },
        "description": {
            "en": "2 Quartz & 100 Dough",
            "id": "2 Quartz dan 100 Dough",
            "ja": "Quartz ×2、Dough ×100"
        },
        "code": "PTPL1204CHIITAN",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-ptpl1204muffin",
        "slug": "ptpl1204muffin",
        "name": {
            "en": "PTPL1204MUFFIN",
            "id": "PTPL1204MUFFIN",
            "ja": "PTPL1204MUFFIN"
        },
        "description": {
            "en": "100 Dough & 10 Broken Wood",
            "id": "100 Dough dan 10 Broken Wood",
            "ja": "Dough ×100、Broken Wood ×10"
        },
        "code": "PTPL1204MUFFIN",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-ptpl1204winx",
        "slug": "ptpl1204winx",
        "name": {
            "en": "PTPL1204WINX",
            "id": "PTPL1204WINX",
            "ja": "PTPL1204WINX"
        },
        "description": {
            "en": "100 Dough & 10 Raw Timber",
            "id": "100 Dough dan 10 Raw Timber",
            "ja": "Dough ×100、Raw Timber ×10"
        },
        "code": "PTPL1204WINX",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-ptpl1204loopy",
        "slug": "ptpl1204loopy",
        "name": {
            "en": "PTPL1204LOOPY",
            "id": "PTPL1204LOOPY",
            "ja": "PTPL1204LOOPY"
        },
        "description": {
            "en": "100 Dough & 2 Iron Ore",
            "id": "100 Dough dan 2 Iron Ore",
            "ja": "Dough ×100、Iron Ore ×2"
        },
        "code": "PTPL1204LOOPY",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-ptpl1204mirala",
        "slug": "ptpl1204mirala",
        "name": {
            "en": "PTPL1204MIRALA",
            "id": "PTPL1204MIRALA",
            "ja": "PTPL1204MIRALA"
        },
        "description": {
            "en": "100 Dough & 10 Broken Wood",
            "id": "100 Dough dan 10 Broken Wood",
            "ja": "Dough ×100、Broken Wood ×10"
        },
        "code": "PTPL1204MIRALA",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-ptpl1204planet",
        "slug": "ptpl1204planet",
        "name": {
            "en": "PTPL1204PLANET",
            "id": "PTPL1204PLANET",
            "ja": "PTPL1204PLANET"
        },
        "description": {
            "en": "100 Dough & 10 Broken Seashell",
            "id": "100 Dough dan 10 Broken Seashell",
            "ja": "Dough ×100、Broken Seashell ×10"
        },
        "code": "PTPL1204PLANET",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-ptpl1204ga",
        "slug": "ptpl1204ga",
        "name": {
            "en": "PTPL1204GA",
            "id": "PTPL1204GA",
            "ja": "PTPL1204GA"
        },
        "description": {
            "en": "100 Dough, 10 Broken Wood & 8 Stone",
            "id": "100 Dough, 10 Broken Wood, dan 8 Stone",
            "ja": "Dough ×100、Broken Wood ×10、Stone ×8"
        },
        "code": "PTPL1204GA",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-ptpl1204life3",
        "slug": "ptpl1204life3",
        "name": {
            "en": "PTPL1204LIFE3",
            "id": "PTPL1204LIFE3",
            "ja": "PTPL1204LIFE3"
        },
        "description": {
            "en": "3 Quartz",
            "id": "3 Quartz",
            "ja": "Quartz ×3"
        },
        "code": "PTPL1204LIFE3",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-ptplcozygift",
        "slug": "ptplcozygift",
        "name": {
            "en": "PTPLCOZYGIFT",
            "id": "PTPLCOZYGIFT",
            "ja": "PTPLCOZYGIFT"
        },
        "description": {
            "en": "5 Curio Whistles (Limited Banner Currency)",
            "id": "5 Curio Whistles (Mata Uang Banner Terbatas)",
            "ja": "Curio Whistle ×5（限定バナー通貨）"
        },
        "code": "PTPLCOZYGIFT",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    },
    {
        "id": "code-9t7bhky6wlqd",
        "slug": "9t7bhky6wlqd",
        "name": {
            "en": "9T7BHKY6WLQD",
            "id": "9T7BHKY6WLQD",
            "ja": "9T7BHKY6WLQD"
        },
        "description": {
            "en": "50 Dough",
            "id": "50 Dough",
            "ja": "Dough ×50"
        },
        "code": "9T7BHKY6WLQD",
        "status": "active",
        "endsAt": null,
        "isPlaceholder": false
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/data/fish.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = [
    {
        "id": "fish-01",
        "slug": "moonfish",
        "name": {
            "en": "Moonfish",
            "id": "Ikan Bulan",
            "ja": "月魚"
        },
        "description": {
            "en": "Placeholder fish entry. Replace with verified game data.",
            "id": "Contoh data ikan. Ganti dengan data game yang terverifikasi.",
            "ja": "魚の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "fish",
        "rarity": "common",
        "habitat": [
            "moonlit-lake"
        ],
        "timeOfDay": [
            "night"
        ],
        "weather": [
            "clear"
        ],
        "sellPrice": 12
    },
    {
        "id": "fish-02",
        "slug": "glassfin",
        "name": {
            "en": "Glassfin",
            "id": "Sirip Kaca",
            "ja": "ガラスヒレウオ"
        },
        "description": {
            "en": "Placeholder fish entry. Replace with verified game data.",
            "id": "Contoh data ikan. Ganti dengan data game yang terverifikasi.",
            "ja": "魚の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "fish",
        "rarity": "uncommon",
        "habitat": [
            "crystal-cove"
        ],
        "timeOfDay": [
            "morning",
            "afternoon"
        ],
        "weather": [
            "sunny"
        ],
        "sellPrice": 24
    },
    {
        "id": "fish-03",
        "slug": "comet-koi",
        "name": {
            "en": "Comet Koi",
            "id": "Koi Komet",
            "ja": "彗星コイ"
        },
        "description": {
            "en": "Placeholder fish entry. Replace with verified game data.",
            "id": "Contoh data ikan. Ganti dengan data game yang terverifikasi.",
            "ja": "魚の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "fish",
        "rarity": "rare",
        "habitat": [
            "moonlit-lake"
        ],
        "timeOfDay": [
            "afternoon"
        ],
        "weather": [
            "rainy"
        ],
        "sellPrice": 46
    },
    {
        "id": "fish-04",
        "slug": "prism-goby",
        "name": {
            "en": "Prism Goby",
            "id": "Goby Prisma",
            "ja": "プリズムハゼ"
        },
        "description": {
            "en": "Placeholder fish entry. Replace with verified game data.",
            "id": "Contoh data ikan. Ganti dengan data game yang terverifikasi.",
            "ja": "魚の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "fish",
        "rarity": "common",
        "habitat": [
            "crystal-cove"
        ],
        "timeOfDay": [
            "morning"
        ],
        "weather": [
            "cloudy"
        ],
        "sellPrice": 9
    },
    {
        "id": "fish-05",
        "slug": "orbit-ray",
        "name": {
            "en": "Orbit Ray",
            "id": "Pari Orbit",
            "ja": "オービットエイ"
        },
        "description": {
            "en": "Placeholder fish entry. Replace with verified game data.",
            "id": "Contoh data ikan. Ganti dengan data game yang terverifikasi.",
            "ja": "魚の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "fish",
        "rarity": "epic",
        "habitat": [
            "starlight-bay"
        ],
        "timeOfDay": [
            "night"
        ],
        "weather": [
            "cloudy"
        ],
        "sellPrice": 88
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/data/furniture.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = [
    {
        "id": "furniture-01",
        "slug": "cloud-window-seat",
        "name": {
            "en": "Cloud Window Seat",
            "id": "Kursi Jendela Awan",
            "ja": "くも窓のベンチ"
        },
        "description": {
            "en": "Placeholder furniture entry. Replace with verified game data.",
            "id": "Contoh furnitur. Ganti dengan data game yang terverifikasi.",
            "ja": "家具の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "rarity": "common",
        "style": "cozy",
        "colors": [
            "cream",
            "blue"
        ],
        "source": {
            "en": "Sample home catalog",
            "id": "Katalog rumah contoh",
            "ja": "サンプル家具カタログ"
        }
    },
    {
        "id": "furniture-02",
        "slug": "moon-phase-lamp",
        "name": {
            "en": "Moon Phase Lamp",
            "id": "Lampu Fase Bulan",
            "ja": "月相ランプ"
        },
        "description": {
            "en": "Placeholder furniture entry. Replace with verified game data.",
            "id": "Contoh furnitur. Ganti dengan data game yang terverifikasi.",
            "ja": "家具の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "rarity": "uncommon",
        "style": "celestial",
        "colors": [
            "violet",
            "silver"
        ],
        "source": {
            "en": "Sample traveling trader",
            "id": "Pedagang keliling contoh",
            "ja": "サンプル旅商人"
        }
    },
    {
        "id": "furniture-03",
        "slug": "orbit-bookshelf",
        "name": {
            "en": "Orbit Bookshelf",
            "id": "Rak Buku Orbit",
            "ja": "オービット本棚"
        },
        "description": {
            "en": "Placeholder furniture entry. Replace with verified game data.",
            "id": "Contoh furnitur. Ganti dengan data game yang terverifikasi.",
            "ja": "家具の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "rarity": "rare",
        "style": "modern",
        "colors": [
            "wood",
            "violet"
        ],
        "source": {
            "en": "Sample crafting bench",
            "id": "Meja kerajinan contoh",
            "ja": "サンプル工作台"
        }
    },
    {
        "id": "furniture-04",
        "slug": "stardust-rug",
        "name": {
            "en": "Stardust Rug",
            "id": "Karpet Debu Bintang",
            "ja": "星くずのラグ"
        },
        "description": {
            "en": "Placeholder furniture entry. Replace with verified game data.",
            "id": "Contoh furnitur. Ganti dengan data game yang terverifikasi.",
            "ja": "家具の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "rarity": "common",
        "style": "cozy",
        "colors": [
            "blue",
            "cream"
        ],
        "source": {
            "en": "Sample seasonal event",
            "id": "Acara musiman contoh",
            "ja": "サンプル季節イベント"
        }
    },
    {
        "id": "furniture-05",
        "slug": "little-planet-globe",
        "name": {
            "en": "Little Planet Globe",
            "id": "Bola Planet Mini",
            "ja": "ちいさな惑星儀"
        },
        "description": {
            "en": "Placeholder furniture entry. Replace with verified game data.",
            "id": "Contoh furnitur. Ganti dengan data game yang terverifikasi.",
            "ja": "家具の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "rarity": "epic",
        "style": "celestial",
        "colors": [
            "violet",
            "blue"
        ],
        "source": {
            "en": "Sample milestone reward",
            "id": "Hadiah pencapaian contoh",
            "ja": "サンプル達成報酬"
        }
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/data/items.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = [
    {
        "id": "item-flour",
        "slug": "cloud-flour",
        "name": {
            "en": "Cloud Flour",
            "id": "Tepung Awan",
            "ja": "くものこな"
        },
        "description": {
            "en": "Placeholder material. Replace with verified game data.",
            "id": "Contoh bahan. Ganti dengan data game yang terverifikasi.",
            "ja": "素材の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "material",
        "uses": {
            "en": "Used in sample baking recipes.",
            "id": "Dipakai dalam contoh resep panggang.",
            "ja": "サンプルの焼き菓子レシピに使います。"
        },
        "sources": [
            {
                "en": "Sample market stall",
                "id": "Kios contoh",
                "ja": "サンプル市場の屋台"
            }
        ],
        "usedIn": [
            "recipe-01",
            "recipe-03",
            "recipe-05"
        ]
    },
    {
        "id": "item-moonmilk",
        "slug": "moonmilk",
        "name": {
            "en": "Moonmilk",
            "id": "Susu Bulan",
            "ja": "ムーンミルク"
        },
        "description": {
            "en": "Placeholder material. Replace with verified game data.",
            "id": "Contoh bahan. Ganti dengan data game yang terverifikasi.",
            "ja": "素材の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "material",
        "uses": {
            "en": "Used in sample drinks and desserts.",
            "id": "Dipakai dalam contoh minuman dan pencuci mulut.",
            "ja": "サンプルの飲み物やデザートに使います。"
        },
        "sources": [
            {
                "en": "Sample garden plot",
                "id": "Kebun contoh",
                "ja": "サンプル菜園"
            }
        ],
        "usedIn": [
            "recipe-02",
            "recipe-05"
        ]
    },
    {
        "id": "item-cloudberry",
        "slug": "cloudberry",
        "name": {
            "en": "Cloudberry",
            "id": "Buah Awan",
            "ja": "クラウドベリー"
        },
        "description": {
            "en": "Placeholder plant. Replace with verified game data.",
            "id": "Contoh tanaman. Ganti dengan data game yang terverifikasi.",
            "ja": "植物の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "plant",
        "uses": {
            "en": "Used in sample desserts and meals.",
            "id": "Dipakai dalam contoh hidangan dan pencuci mulut.",
            "ja": "サンプルの料理やデザートに使います。"
        },
        "sources": [
            {
                "en": "Sample meadow",
                "id": "Padang rumput contoh",
                "ja": "サンプル草原"
            }
        ],
        "usedIn": [
            "recipe-01",
            "recipe-04"
        ]
    },
    {
        "id": "item-lantern-leaf",
        "slug": "lantern-leaf",
        "name": {
            "en": "Lantern Leaf",
            "id": "Daun Lentera",
            "ja": "ランタンリーフ"
        },
        "description": {
            "en": "Placeholder plant. Replace with verified game data.",
            "id": "Contoh tanaman. Ganti dengan data game yang terverifikasi.",
            "ja": "植物の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "plant",
        "uses": {
            "en": "Used in sample drinks and soups.",
            "id": "Dipakai dalam contoh minuman dan sup.",
            "ja": "サンプルの飲み物やスープに使います。"
        },
        "sources": [
            {
                "en": "Sample garden plot",
                "id": "Kebun contoh",
                "ja": "サンプル菜園"
            }
        ],
        "usedIn": [
            "recipe-02",
            "recipe-04"
        ]
    },
    {
        "id": "item-stardust",
        "slug": "stardust",
        "name": {
            "en": "Stardust",
            "id": "Debu Bintang",
            "ja": "星のかけら"
        },
        "description": {
            "en": "Placeholder material. Replace with verified game data.",
            "id": "Contoh bahan. Ganti dengan data game yang terverifikasi.",
            "ja": "素材の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "material",
        "uses": {
            "en": "Used in a sample special recipe.",
            "id": "Dipakai dalam contoh resep spesial.",
            "ja": "サンプルの特別なレシピに使います。"
        },
        "sources": [
            {
                "en": "Sample night market",
                "id": "Pasar malam contoh",
                "ja": "サンプル夜市"
            }
        ],
        "usedIn": [
            "recipe-03"
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/data/neighbors.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("[{\"id\":\"neighbor-dorjelang\",\"slug\":\"dorjelang\",\"name\":{\"en\":\"Dorjelang\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Dorjelang.webp\",\"role\":{\"en\":\"Hatmaker\"},\"galaxy\":\"Hexia\",\"birthday\":{\"month\":5,\"day\":2,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Caterpillar Fungus Herbal Remedy\"},{\"en\":\"Cloudherder's Hatmaking Chest\"}],\"likes\":[{\"tag\":\"Red\",\"items\":[]},{\"tag\":\"Orange\",\"items\":[]},{\"tag\":\"Natural Fiber\",\"items\":[]},{\"tag\":\"Headwear\",\"items\":[]},{\"tag\":\"Grilled\",\"items\":[]},{\"tag\":\"Romantic\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Beetle\",\"items\":[]},{\"tag\":\"Metal\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-elsasani\",\"slug\":\"elsasani\",\"name\":{\"en\":\"Elsasani\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Elsasani.webp\",\"role\":{\"en\":\"Starsea Racer\"},\"birthday\":{\"month\":2,\"day\":14,\"status\":\"confirmed\"},\"hasGifting\":false,\"alias\":\"Sani\",\"favoriteGiftNames\":[],\"likes\":[],\"dislikes\":[],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-frostia\",\"slug\":\"frostia\",\"name\":{\"en\":\"Frostia\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Frostia.webp\",\"role\":{\"en\":\"Mystic Scholar\"},\"galaxy\":\"Norvan\",\"birthday\":{\"month\":9,\"day\":9,\"status\":\"unverified\"},\"hasGifting\":true,\"favoriteGiftNames\":[],\"likes\":[],\"dislikes\":[],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-glenn\",\"slug\":\"glenn\",\"name\":{\"en\":\"Glenn\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Glenn.webp\",\"role\":{\"en\":\"Shopkeeper\"},\"birthday\":{\"month\":5,\"day\":1,\"status\":\"confirmed\"},\"hasGifting\":false,\"favoriteGiftNames\":[],\"likes\":[],\"dislikes\":[],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-harpeno\",\"slug\":\"harpeno\",\"name\":{\"en\":\"Harpeno\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Harpeno.webp\",\"role\":{\"en\":\"Starsea Patrol Officer\"},\"galaxy\":\"Taffeh\",\"birthday\":{\"month\":12,\"day\":7,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Harborlight Signal Mood Light\"},{\"en\":\"Carapulcra Stew\"},{\"en\":\"Harborlight Charging Bookcase\"},{\"en\":\"EV Charging Station\"}],\"likes\":[{\"tag\":\"Stew\",\"items\":[]},{\"tag\":\"Wood\",\"items\":[]},{\"tag\":\"Glasses\",\"items\":[]},{\"tag\":\"Multicolor\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Laptop\",\"items\":[]},{\"tag\":\"Glass\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-heyu\",\"slug\":\"heyu\",\"name\":{\"en\":\"Heyu\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Heyu.webp\",\"role\":{\"en\":\"Hot Spring Innkeeper\"},\"galaxy\":\"Hexia\",\"birthday\":{\"month\":2,\"day\":15,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Crane of Longevity Calligraphy Set\"},{\"en\":\"Di San Xian\"},{\"en\":\"Leisurely Pause Tea Stove\"},{\"en\":\"Welcoming Pine Seed\"}],\"likes\":[{\"tag\":\"White\",\"items\":[]},{\"tag\":\"Black\",\"items\":[]},{\"tag\":\"Dessert\",\"items\":[]},{\"tag\":\"Bathtub\",\"items\":[]},{\"tag\":\"Water Features\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Fish\",\"items\":[]},{\"tag\":\"Contains Seafood\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-isaki\",\"slug\":\"isaki\",\"name\":{\"en\":\"Isaki\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Isaki.webp\",\"role\":{\"en\":\"Battle Beetle Trainer\"},\"galaxy\":\"Hexia\",\"birthday\":{\"month\":7,\"day\":22,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Kabuto Beetle\"},{\"en\":\"Rustic Dog House\"},{\"en\":\"Golden Daikabutomaru Statue\"},{\"en\":\"Kabuto Rice Bun\"}],\"likes\":[{\"tag\":\"Beetle\",\"items\":[]},{\"tag\":\"Yellow\",\"items\":[]},{\"tag\":\"Wood\",\"items\":[]},{\"tag\":\"Street Decor\",\"items\":[]},{\"tag\":\"Sporty\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Aquatic Creatures\",\"items\":[]},{\"tag\":\"Classic\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-manna\",\"slug\":\"manna\",\"name\":{\"en\":\"Manna\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Manna.webp\",\"role\":{\"en\":\"Action Actor\"},\"galaxy\":\"Hexia\",\"birthday\":{\"month\":2,\"day\":22,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Peach Grove Master Wooden Dummy\"},{\"en\":\"Peach Grove Master Plum Blossom Poles\"},{\"en\":\"Professional Projector\"}],\"likes\":[{\"tag\":\"Black\",\"items\":[]},{\"tag\":\"White\",\"items\":[]},{\"tag\":\"Contains Fruit\",\"items\":[]},{\"tag\":\"Slippers\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Recycling\",\"items\":[]},{\"tag\":\"Contains Pepper\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-medowlyn\",\"slug\":\"medowlyn\",\"name\":{\"en\":\"Medowlyn\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Medowlyn.webp\",\"role\":{\"en\":\"Plushie Designer\"},\"galaxy\":\"Norvan\",\"birthday\":{\"month\":7,\"day\":5,\"status\":\"confirmed\"},\"hasGifting\":true,\"alias\":\"Floofie\",\"favoriteGiftNames\":[{\"en\":\"Cloudlet Cookies\"},{\"en\":\"Fluffy Clouds Plushie\"},{\"en\":\"Sleepymoon Nightgown\"},{\"en\":\"Wildgrass\"}],\"likes\":[{\"tag\":\"Plushie\",\"items\":[]},{\"tag\":\"Blue\",\"items\":[]},{\"tag\":\"Dress\",\"items\":[]},{\"tag\":\"White\",\"items\":[]},{\"tag\":\"Flower\",\"items\":[]},{\"tag\":\"Contains Tomato\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Metal\",\"items\":[]},{\"tag\":\"Shore-Dweller\",\"items\":[]},{\"tag\":\"Contains Seafood\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-mobai\",\"slug\":\"mobai\",\"name\":{\"en\":\"Mobai\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Mobai.webp\",\"role\":{\"en\":\"Life Coordinator\"},\"birthday\":{\"month\":2,\"day\":19,\"status\":\"confirmed\"},\"hasGifting\":false,\"favoriteGiftNames\":[],\"likes\":[],\"dislikes\":[],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-mors\",\"slug\":\"mors\",\"name\":{\"en\":\"Mors\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Mors.webp\",\"role\":{\"en\":\"Curator of the Omni-Gallery\"},\"birthday\":{\"month\":12,\"day\":8,\"status\":\"confirmed\"},\"hasGifting\":false,\"favoriteGiftNames\":[],\"likes\":[],\"dislikes\":[],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-msafiri\",\"slug\":\"msafiri\",\"name\":{\"en\":\"Msafiri\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Msafiri.webp\",\"role\":{\"en\":\"Adventure Guide\"},\"galaxy\":\"Taffeh\",\"birthday\":{\"month\":8,\"day\":8,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Grainharvester's Haystacks\"},{\"en\":\"Yellowbloom Potted Cactus\"},{\"en\":\"Handmade Tabby Cat Plushie\"}],\"likes\":[{\"tag\":\"Brown\",\"items\":[]},{\"tag\":\"Natural Fiber\",\"items\":[]},{\"tag\":\"Grilled\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Field & Orchard Salad\",\"items\":[]},{\"tag\":\"Bathtub\",\"items\":[]},{\"tag\":\"Drinks\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-nerina\",\"slug\":\"nerina\",\"name\":{\"en\":\"Nerina\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Nerina.webp\",\"role\":{\"en\":\"Composer\"},\"galaxy\":\"Pashah\",\"birthday\":{\"month\":6,\"day\":8,\"status\":\"unverified\"},\"hasGifting\":true,\"favoriteGiftNames\":[],\"likes\":[],\"dislikes\":[],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-rebella\",\"slug\":\"rebella\",\"name\":{\"en\":\"Rebella\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Rebella.webp\",\"role\":{\"en\":\"Gemsmith\"},\"galaxy\":\"Norvan\",\"birthday\":{\"month\":2,\"day\":9,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Goldflux Ore\"},{\"en\":\"BBQ Meatshrooms\"}],\"likes\":[{\"tag\":\"Green\",\"items\":[]},{\"tag\":\"Teal\",\"items\":[]},{\"tag\":\"Stone\",\"items\":[]},{\"tag\":\"Meat Dish\",\"items\":[]},{\"tag\":\"Fridge\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Veggies\",\"items\":[]},{\"tag\":\"Plastic\",\"items\":[]},{\"tag\":\"Classic\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-tika\",\"slug\":\"tika\",\"name\":{\"en\":\"Tika\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Tika.webp\",\"role\":{\"en\":\"Agriculture Student\"},\"galaxy\":\"Taffeh\",\"birthday\":{\"month\":8,\"day\":16,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Avocado\"}],\"likes\":[{\"tag\":\"Farm Decor\",\"items\":[]},{\"tag\":\"Green\",\"items\":[]},{\"tag\":\"Wood\",\"items\":[]},{\"tag\":\"Contains Fruit\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Wildgrass\",\"items\":[]},{\"tag\":\"Study Supplies\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-trixie\",\"slug\":\"trixie\",\"name\":{\"en\":\"Trixie\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Trixie.webp\",\"role\":{\"en\":\"Intern Broadcaster\"},\"birthday\":{\"month\":4,\"day\":1,\"status\":\"confirmed\"},\"hasGifting\":false,\"favoriteGiftNames\":[],\"likes\":[],\"dislikes\":[],\"likedGifts\":[],\"dislikedGifts\":[]},{\"id\":\"neighbor-yunguo\",\"slug\":\"yunguo\",\"name\":{\"en\":\"Yunguo\"},\"description\":{\"en\":\"Neighbor profile details have not been added yet.\",\"id\":\"Detail profil tetangga belum ditambahkan.\",\"ja\":\"住民プロフィールの詳細はまだ登録されていません。\"},\"image\":\"/images/neighbors/Yunguo.webp\",\"role\":{\"en\":\"Cultivator\"},\"galaxy\":\"Hexia\",\"birthday\":{\"month\":9,\"day\":19,\"status\":\"confirmed\"},\"hasGifting\":true,\"favoriteGiftNames\":[{\"en\":\"Apple\"},{\"en\":\"Bamboo Log\"},{\"en\":\"Bamboo Apple Slushie\"},{\"en\":\"Granny's Veggie Fried Rice\"}],\"likes\":[{\"tag\":\"Farm Decor\",\"items\":[]},{\"tag\":\"Green\",\"items\":[]},{\"tag\":\"Red\",\"items\":[]},{\"tag\":\"Bamboo\",\"items\":[]},{\"tag\":\"Fertilizer\",\"items\":[]}],\"dislikes\":[{\"tag\":\"Black\",\"items\":[]},{\"tag\":\"Plastic\",\"items\":[]}],\"likedGifts\":[],\"dislikedGifts\":[]}]");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/data/recipes.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = [
    {
        "id": "recipe-01",
        "slug": "cloudlet-cookies",
        "name": {
            "en": "Cloudlet Cookies",
            "id": "Kue Awan",
            "ja": "クラウドクッキー"
        },
        "description": {
            "en": "Placeholder recipe entry. Replace with verified game data.",
            "id": "Contoh resep. Ganti dengan data game yang terverifikasi.",
            "ja": "レシピの仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "rarity": "common",
        "cuisine": "baked",
        "ingredients": [
            {
                "itemId": "item-flour",
                "qty": 2
            },
            {
                "itemId": "item-cloudberry",
                "qty": 1
            }
        ],
        "kitchenware": "oven",
        "likedBy": [
            "neighbor-01"
        ]
    },
    {
        "id": "recipe-02",
        "slug": "moonmilk-tea",
        "name": {
            "en": "Moonmilk Tea",
            "id": "Teh Susu Bulan",
            "ja": "ムーンミルクティー"
        },
        "description": {
            "en": "Placeholder recipe entry. Replace with verified game data.",
            "id": "Contoh resep. Ganti dengan data game yang terverifikasi.",
            "ja": "レシピの仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "rarity": "uncommon",
        "cuisine": "drink",
        "ingredients": [
            {
                "itemId": "item-moonmilk",
                "qty": 1
            },
            {
                "itemId": "item-lantern-leaf",
                "qty": 1
            }
        ],
        "kitchenware": "kettle",
        "likedBy": [
            "neighbor-02"
        ]
    },
    {
        "id": "recipe-03",
        "slug": "starlight-tart",
        "name": {
            "en": "Starlight Tart",
            "id": "Pai Cahaya Bintang",
            "ja": "星明かりのタルト"
        },
        "description": {
            "en": "Placeholder recipe entry. Replace with verified game data.",
            "id": "Contoh resep. Ganti dengan data game yang terverifikasi.",
            "ja": "レシピの仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "rarity": "rare",
        "cuisine": "dessert",
        "ingredients": [
            {
                "itemId": "item-flour",
                "qty": 1
            },
            {
                "itemId": "item-stardust",
                "qty": 2
            }
        ],
        "kitchenware": "oven",
        "likedBy": [
            "neighbor-03"
        ]
    },
    {
        "id": "recipe-04",
        "slug": "sunset-garden-soup",
        "name": {
            "en": "Sunset Garden Soup",
            "id": "Sup Kebun Senja",
            "ja": "夕暮れガーデンスープ"
        },
        "description": {
            "en": "Placeholder recipe entry. Replace with verified game data.",
            "id": "Contoh resep. Ganti dengan data game yang terverifikasi.",
            "ja": "レシピの仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "rarity": "uncommon",
        "cuisine": "soup",
        "ingredients": [
            {
                "itemId": "item-cloudberry",
                "qty": 1
            },
            {
                "itemId": "item-lantern-leaf",
                "qty": 2
            }
        ],
        "kitchenware": "pot",
        "likedBy": [
            "neighbor-04"
        ]
    },
    {
        "id": "recipe-05",
        "slug": "pebble-pudding",
        "name": {
            "en": "Pebble Pudding",
            "id": "Puding Kerikil",
            "ja": "こいしプリン"
        },
        "description": {
            "en": "Placeholder recipe entry. Replace with verified game data.",
            "id": "Contoh resep. Ganti dengan data game yang terverifikasi.",
            "ja": "レシピの仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "rarity": "common",
        "cuisine": "dessert",
        "ingredients": [
            {
                "itemId": "item-moonmilk",
                "qty": 1
            },
            {
                "itemId": "item-flour",
                "qty": 1
            }
        ],
        "kitchenware": "stove",
        "likedBy": [
            "neighbor-05"
        ]
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/data/shore-dwellers.json.[json].cjs [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = [
    {
        "id": "shore-01",
        "slug": "pebble-crab",
        "name": {
            "en": "Pebble Crab",
            "id": "Kepiting Kerikil",
            "ja": "こいしガニ"
        },
        "description": {
            "en": "Placeholder shore-dweller entry. Replace with verified game data.",
            "id": "Contoh data hewan pantai. Ganti dengan data game yang terverifikasi.",
            "ja": "海辺の生き物の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "shore-dweller",
        "rarity": "common",
        "habitat": [
            "quiet-shore"
        ],
        "timeOfDay": [
            "morning",
            "afternoon"
        ],
        "weather": [
            "sunny"
        ],
        "sellPrice": 11
    },
    {
        "id": "shore-02",
        "slug": "tidepool-snail",
        "name": {
            "en": "Tidepool Snail",
            "id": "Siput Kolam Pasang",
            "ja": "潮だまりのカタツムリ"
        },
        "description": {
            "en": "Placeholder shore-dweller entry. Replace with verified game data.",
            "id": "Contoh data hewan pantai. Ganti dengan data game yang terverifikasi.",
            "ja": "海辺の生き物の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "shore-dweller",
        "rarity": "uncommon",
        "habitat": [
            "quiet-shore"
        ],
        "timeOfDay": [
            "morning"
        ],
        "weather": [
            "rainy"
        ],
        "sellPrice": 17
    },
    {
        "id": "shore-03",
        "slug": "star-sand-dollar",
        "name": {
            "en": "Star Sand Dollar",
            "id": "Koin Pasir Bintang",
            "ja": "星砂カシパン"
        },
        "description": {
            "en": "Placeholder shore-dweller entry. Replace with verified game data.",
            "id": "Contoh data hewan pantai. Ganti dengan data game yang terverifikasi.",
            "ja": "海辺の生き物の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "shore-dweller",
        "rarity": "rare",
        "habitat": [
            "starlight-bay"
        ],
        "timeOfDay": [
            "night"
        ],
        "weather": [
            "clear"
        ],
        "sellPrice": 39
    },
    {
        "id": "shore-04",
        "slug": "driftwood-sprite",
        "name": {
            "en": "Driftwood Sprite",
            "id": "Peri Kayu Apung",
            "ja": "流木のこびと"
        },
        "description": {
            "en": "Placeholder shore-dweller entry. Replace with verified game data.",
            "id": "Contoh data hewan pantai. Ganti dengan data game yang terverifikasi.",
            "ja": "海辺の生き物の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "shore-dweller",
        "rarity": "common",
        "habitat": [
            "driftwood-cove"
        ],
        "timeOfDay": [
            "afternoon"
        ],
        "weather": [
            "cloudy"
        ],
        "sellPrice": 7
    },
    {
        "id": "shore-05",
        "slug": "moon-shell",
        "name": {
            "en": "Moon Shell",
            "id": "Cangkang Bulan",
            "ja": "月の貝がら"
        },
        "description": {
            "en": "Placeholder shore-dweller entry. Replace with verified game data.",
            "id": "Contoh data hewan pantai. Ganti dengan data game yang terverifikasi.",
            "ja": "海辺の生き物の仮データです。確認済みのゲーム情報に置き換えてください。"
        },
        "image": "/images/placeholder.svg",
        "type": "shore-dweller",
        "rarity": "epic",
        "habitat": [
            "driftwood-cove"
        ],
        "timeOfDay": [
            "night"
        ],
        "weather": [
            "cloudy"
        ],
        "sellPrice": 67
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);

//# sourceMappingURL=_0-jb-4kfo0ggt._.js.map