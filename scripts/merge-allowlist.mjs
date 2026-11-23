// Git merge driver for the architecture allow-lists: entries only leave, counts only shrink.
// Usage: node scripts/merge-allowlist.mjs <base> <ours> <theirs>   (git's %O %A %B)
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

class ShapeConflict extends Error {}

const kindOf = value => {
    if (Array.isArray(value)) {
        return 'array';
    }
    if (value !== null && typeof value === 'object') {
        return 'object';
    }
    return typeof value === 'number' ? 'number' : 'leaf';
};

const sameJson = (a, b) => JSON.stringify(a) === JSON.stringify(b);

const byCodeUnit = (a, b) => {
    if (a === b) {
        return 0;
    }
    return a < b ? -1 : 1;
};

// New entries go before the first kept one that sorts after them, else at the end.
function insertSorted(list, entry, keyOf) {
    const at = list.findIndex(
        item => byCodeUnit(keyOf(item), keyOf(entry)) > 0,
    );
    list.splice(at === -1 ? list.length : at, 0, entry);
}

function mergeArrays(base, ours, theirs) {
    const inBase = new Set((base ?? []).map(item => JSON.stringify(item)));
    const inOurs = new Set(ours.map(item => JSON.stringify(item)));
    const inTheirs = new Set(theirs.map(item => JSON.stringify(item)));
    const kept = [];
    const seen = new Set();
    for (const item of ours) {
        const key = JSON.stringify(item);
        const removedByTheirs = inBase.has(key) && !inTheirs.has(key);
        if (!removedByTheirs && !seen.has(key)) {
            seen.add(key);
            kept.push(item);
        }
    }
    for (const item of theirs) {
        const key = JSON.stringify(item);
        if (!inBase.has(key) && !inOurs.has(key) && !seen.has(key)) {
            seen.add(key);
            insertSorted(kept, item, entry =>
                typeof entry === 'string' ? entry : JSON.stringify(entry),
            );
        }
    }
    return kept;
}

function mergeObjects(base, ours, theirs, path) {
    const has = (object, key) =>
        object !== undefined && Object.hasOwn(object, key);
    const entries = [];
    for (const key of Object.keys(ours)) {
        if (has(theirs, key)) {
            entries.push([
                key,
                mergeValue(base?.[key], ours[key], theirs[key], [...path, key]),
            ]);
        } else if (!has(base, key)) {
            entries.push([key, ours[key]]);
        }
    }
    for (const key of Object.keys(theirs)) {
        if (!has(ours, key) && !has(base, key)) {
            insertSorted(entries, [key, theirs[key]], entry => entry[0]);
        }
    }
    return Object.fromEntries(entries);
}

function mergeValue(base, ours, theirs, path) {
    const kind = kindOf(ours);
    if (kind !== kindOf(theirs)) {
        throw new ShapeConflict(
            `${path.join('/') || 'top level'}: ours is ${kind}, theirs is ${kindOf(theirs)}`,
        );
    }
    const baseValue =
        base !== undefined && kindOf(base) === kind ? base : undefined;
    if (kind === 'array') {
        return mergeArrays(baseValue, ours, theirs);
    }
    if (kind === 'object') {
        return mergeObjects(baseValue, ours, theirs, path);
    }
    if (kind === 'number') {
        return Math.min(ours, theirs);
    }
    if (sameJson(ours, theirs) || sameJson(theirs, baseValue)) {
        return ours;
    }
    if (sameJson(ours, baseValue)) {
        return theirs;
    }
    throw new ShapeConflict(
        `${path.join('/') || 'top level'}: both sides changed the value`,
    );
}

export function mergeAllowlist(base, ours, theirs) {
    try {
        return { ok: true, value: mergeValue(base, ours, theirs, []) };
    } catch (error) {
        if (error instanceof ShapeConflict) {
            return { ok: false, reason: error.message };
        }
        throw error;
    }
}

const format = value => `${JSON.stringify(value, null, 4)}\n`;

function parse(label, text) {
    if (text.trim() === '') {
        return { ok: true, value: undefined };
    }
    try {
        return { ok: true, value: JSON.parse(text) };
    } catch {
        return { ok: false, reason: `${label} is not valid JSON` };
    }
}

export function mergeAllowlistText(baseText, oursText, theirsText) {
    const parsed = [
        parse('base', baseText),
        parse('ours', oursText),
        parse('theirs', theirsText),
    ];
    const bad = parsed.find(side => !side.ok);
    if (bad) {
        return { ok: false, reason: bad.reason };
    }
    const [base, ours, theirs] = parsed.map(side => side.value);
    if (ours === undefined || theirs === undefined) {
        return { ok: false, reason: 'ours or theirs is empty' };
    }
    const merged = mergeAllowlist(base, ours, theirs);
    if (!merged.ok) {
        return merged;
    }
    const unchanged = sameJson(merged.value, ours);
    return { ok: true, text: unchanged ? oursText : format(merged.value) };
}

function main([basePath, oursPath, theirsPath]) {
    if (!basePath || !oursPath || !theirsPath) {
        console.error('usage: merge-allowlist.mjs <base> <ours> <theirs>');
        return 1;
    }
    const read = file => fs.readFileSync(file, 'utf8');
    const merged = mergeAllowlistText(
        read(basePath),
        read(oursPath),
        read(theirsPath),
    );
    if (!merged.ok) {
        console.error(`merge-allowlist: ${merged.reason}`);
        return 1;
    }
    fs.writeFileSync(oursPath, merged.text);
    return 0;
}

if (
    process.argv[1] &&
    import.meta.url === pathToFileURL(process.argv[1]).href
) {
    process.exitCode = main(process.argv.slice(2));
}
