/**
 * @jest-environment node
 */
/// <reference types="node" />
import {
    callsByFile,
    countViolations,
    loadCountList,
} from '../helpers/call-sites';

const effectFix =
    'Derive it in render, use the event handler, or the query layer; an effect only for a subscription or an animation, in one named hook.';
const memoFix = 'React Compiler memoises; remove it.';

describe('architecture effects', () => {
    it('keeps useEffect and useLayoutEffect at or under the allow-list', () => {
        const found = callsByFile(['useEffect', 'useLayoutEffect']);
        const { tooMany, stale } = countViolations(
            found,
            loadCountList('src/tests/unit/effect-allowlist.json'),
            effectFix,
        );
        expect(tooMany).toEqual([]);
        expect(stale).toEqual([]);
    });

    it('keeps useMemo and useCallback at or under the allow-list', () => {
        const found = callsByFile(['useMemo', 'useCallback'], file =>
            /worklet/.test(file.split('/').pop() ?? ''),
        );
        const { tooMany, stale } = countViolations(
            found,
            loadCountList('src/tests/unit/memo-allowlist.json'),
            memoFix,
        );
        expect(tooMany).toEqual([]);
        expect(stale).toEqual([]);
    });
});
