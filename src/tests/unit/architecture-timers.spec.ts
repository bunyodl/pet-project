/**
 * @jest-environment node
 */
/// <reference types="node" />
import fs from 'node:fs';
import path from 'node:path';

import { loadAllowList, repoRoot } from '../helpers/architecture';
import { callsByFile } from '../helpers/call-sites';

const timerFix =
    'A timer is for a schedule, a network timeout, a backoff or a debounce. To wait for something, react to the event.';
const timerNames = [
    'setTimeout',
    'setInterval',
    'requestAnimationFrame',
    'requestIdleCallback',
    'InteractionManager',
];
const sanctionedClock = 'src/shared/hooks/use-now.ts';

describe('architecture timers', () => {
    const found = Object.keys(callsByFile(timerNames));
    const allowed = loadAllowList('src/tests/unit/timer-allowlist.json');

    it('uses timers only in the allow-listed files and app/dev', () => {
        const offenders = found
            .filter(file => !allowed.includes(file))
            .filter(file => !file.startsWith('app/dev/'))
            .map(file => `${file}: ${timerFix}`);
        expect(offenders).toEqual([]);
    });

    it('lists no file that stopped using a timer', () => {
        const clockMissing = !fs.existsSync(
            path.join(repoRoot, sanctionedClock),
        );
        const stale = allowed
            .filter(file => !found.includes(file))
            .filter(file => !(clockMissing && file === sanctionedClock));
        expect(stale).toEqual([]);
    });
});
