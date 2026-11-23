/**
 * @jest-environment node
 */
import {
    mergeAllowlist,
    mergeAllowlistText,
} from '../../../scripts/merge-allowlist.mjs';

const merged = (base: unknown, ours: unknown, theirs: unknown) => {
    const result = mergeAllowlist(base, ours, theirs);
    if (!result.ok) {
        throw new Error(result.reason);
    }
    return result.value;
};

describe('merge-allowlist arrays', () => {
    const base = ['a', 'b', 'c', 'd', 'e', 'f'];

    it('keeps only what both sides still have when they remove different entries', () => {
        expect(merged(base, ['d', 'e', 'f'], ['a', 'b', 'c', 'd'])).toEqual([
            'd',
        ]);
    });

    it('drops an entry one side removed and the other kept', () => {
        expect(merged(base, base, ['a', 'c', 'd', 'e', 'f'])).toEqual([
            'a',
            'c',
            'd',
            'e',
            'f',
        ]);
    });

    it('keeps an entry either side added, in sorted position', () => {
        expect(merged(['a', 'c'], ['a', 'b', 'c'], ['a', 'c', 'd'])).toEqual([
            'a',
            'b',
            'c',
            'd',
        ]);
    });

    it('drops duplicates', () => {
        expect(merged(['a'], ['a', 'b'], ['a', 'b'])).toEqual(['a', 'b']);
    });
});

describe('merge-allowlist count maps', () => {
    const base = { 'a.ts': 5, 'b.ts': 5, 'c.ts': 5, 'd.ts': 5 };

    it('keeps both lowered counts when each side lowers a different key', () => {
        expect(
            merged(base, { ...base, 'a.ts': 3 }, { ...base, 'b.ts': 2 }),
        ).toEqual({ 'a.ts': 3, 'b.ts': 2, 'c.ts': 5, 'd.ts': 5 });
    });

    it('takes the smaller count when both lower the same key', () => {
        expect(
            merged(base, { ...base, 'a.ts': 3 }, { ...base, 'a.ts': 1 }),
        ).toEqual({ ...base, 'a.ts': 1 });
    });

    it('keeps a key deleted on one side deleted', () => {
        const { 'a.ts': _gone, ...withoutA } = base;
        expect(merged(base, { ...base, 'a.ts': 1 }, withoutA)).toEqual(
            withoutA,
        );
    });

    it('keeps the added key of a rename and drops the old one', () => {
        const { 'b.ts': _old, ...withoutB } = base;
        expect(
            merged(base, { ...withoutB, 'e.ts': 5 }, { ...base, 'c.ts': 4 }),
        ).toEqual({ 'a.ts': 5, 'c.ts': 4, 'd.ts': 5, 'e.ts': 5 });
    });

    it('sorts a key the other side added into place', () => {
        expect(
            merged({ a: 1, z: 1 }, { a: 1, z: 1 }, { a: 1, m: 1, z: 1 }),
        ).toEqual({ a: 1, m: 1, z: 1 });
    });
});

describe('merge-allowlist nested files', () => {
    it('merges each section and nested count map on its own', () => {
        const base = { files: { 'a.ts': 9, 'b.ts': 9 }, hook: ['x', 'y', 'z'] };
        const ours = { files: { 'a.ts': 4, 'b.ts': 9 }, hook: ['y', 'z'] };
        const theirs = { files: { 'a.ts': 9, 'b.ts': 6 }, hook: ['x', 'y'] };
        expect(merged(base, ours, theirs)).toEqual({
            files: { 'a.ts': 4, 'b.ts': 6 },
            hook: ['y'],
        });
    });

    it('takes their string value when only they changed it', () => {
        expect(merged({ a: 'x' }, { a: 'x' }, { a: 'y' })).toEqual({ a: 'y' });
    });
});

describe('merge-allowlist conflicts', () => {
    it('reports a shape mismatch between ours and theirs', () => {
        expect(mergeAllowlist([], ['a'], { a: 1 }).ok).toBe(false);
        expect(mergeAllowlist({}, { a: 1 }, { a: ['x'] }).ok).toBe(false);
    });

    it('reports a value both sides changed differently', () => {
        expect(mergeAllowlist({ a: 'x' }, { a: 'y' }, { a: 'z' }).ok).toBe(
            false,
        );
    });

    it('reports text that is not JSON', () => {
        expect(mergeAllowlistText('[]', '[', '[]').ok).toBe(false);
    });
});

describe('merge-allowlist text', () => {
    it('returns ours byte for byte when nothing changes', () => {
        const ours = '{\n    "b": 1,\n    "a": 2\n}\n';
        const result = mergeAllowlistText(ours, ours, ours);
        expect(result).toEqual({ ok: true, text: ours });
    });

    it('writes four-space JSON with a trailing newline', () => {
        const result = mergeAllowlistText('["a"]', '["a"]', '["a","b"]');
        expect(result).toEqual({
            ok: true,
            text: '[\n    "a",\n    "b"\n]\n',
        });
    });
});
