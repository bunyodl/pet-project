/**
 * @jest-environment node
 */
// tsconfig limits global types to jest; this Node-side test needs Node's.
/// <reference types="node" />
import fs from 'node:fs';
import path from 'node:path';

import webTokens from '../fixtures/design-tokens/web-tokens.json';

// Colour tokens the app adds on top of the web's (none needed so far).
const APP_ONLY_COLORS: string[] = [];

const css = fs.readFileSync(
    path.join(__dirname, '..', '..', 'global.css'),
    'utf8',
);

function declarations(prefix: string): Map<string, string> {
    const found = new Map<string, string>();
    const pattern = new RegExp(`(${prefix}[\\w-]*)\\s*:\\s*([^;]+);`, 'g');
    for (const [, name, value] of css.matchAll(pattern)) {
        if (name !== undefined && value !== undefined) {
            found.set(name, value.trim());
        }
    }
    return found;
}

describe('src/global.css tokens', () => {
    const colors = declarations('--color-');

    it('has the web colour tokens, 149 of them', () => {
        expect(Object.keys(webTokens)).toHaveLength(149);
    });

    it.each(Object.entries(webTokens))(
        'defines %s with the web value',
        (name, value) => {
            expect(colors.get(name)).toBe(value);
        },
    );

    it('defines no other colour token', () => {
        const extra = [...colors.keys()].filter(
            name => !(name in webTokens) && !APP_ONLY_COLORS.includes(name),
        );

        expect(extra).toEqual([]);
    });

    it('resolves the radius scale to the web values', () => {
        const radii = declarations('--radius-');

        expect(Object.fromEntries(radii)).toEqual({
            '--radius-sm': '12px',
            '--radius-md': '14px',
            '--radius-lg': '16px',
            '--radius-xl': '20px',
        });
    });
});
