/**
 * @jest-environment node
 */
// tsconfig limits global types to jest; this Node-side test needs Node's.
/// <reference types="node" />
import fs from 'node:fs';
import path from 'node:path';

import webTokens from '../fixtures/design-tokens/web-tokens.json';

// Colour tokens the UI kit adds on top of the web's.
const APP_ONLY_COLORS: string[] = [
    '--color-navy',
    '--color-primary-text',
    '--color-primary-on-dark',
    '--color-primary-soft',
    '--color-primary-wash',
    '--color-primary-tint',
    '--color-primary-tint-border',
    '--color-surface-subtle',
    '--color-divider',
    '--color-text-secondary',
    '--color-text-muted',
    '--color-text-disabled',
    '--color-control-off',
    '--color-switch-off',
    '--color-win',
    '--color-win-bg',
    '--color-win-soft',
    '--color-loss',
    '--color-loss-bg',
    '--color-loss-toast',
    '--color-live',
    '--color-gold-text',
    '--color-gold-bg',
    '--color-gold-border',
    '--color-gold-bright',
    '--color-scrim',
    '--color-on-dark',
    '--color-on-dark-muted',
    '--color-on-dark-fill',
    '--color-on-dark-track',
];

// Web tokens the kit redefines: ink and icon-muted take the kit values.
const KIT_OVERRIDES = ['--color-ink', '--color-icon-muted'];

const RETIRED_WEB_COLORS =
    /^--color-(prediction-|community-|badge-|insights-bar-muted$|(surface-([1-689]|1[0-4])|line-[1-5]|tone-\d)$)/;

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

    it.each(
        Object.entries(webTokens).filter(
            ([name]) =>
                !KIT_OVERRIDES.includes(name) && !RETIRED_WEB_COLORS.test(name),
        ),
    )('defines %s with the web value', (name, value) => {
        expect(colors.get(name)).toBe(value);
    });

    it('drops the retired web colour tokens', () => {
        const retired = Object.keys(webTokens).filter(name =>
            RETIRED_WEB_COLORS.test(name),
        );

        expect(retired).toHaveLength(81);
        expect(retired.filter(name => colors.has(name))).toEqual([]);
    });

    it('defines no other colour token', () => {
        const extra = [...colors.keys()].filter(
            name => !(name in webTokens) && !APP_ONLY_COLORS.includes(name),
        );

        expect(extra).toEqual([]);
    });

    it('resolves the radius scale to the kit values', () => {
        const radii = declarations('--radius-');

        expect(Object.fromEntries(radii)).toEqual({
            '--radius-xs': '4px',
            '--radius-sm': '6px',
            '--radius-md': '12px',
            '--radius-lg': '14px',
            '--radius-xl': '16px',
            '--radius-2xl': '20px',
            '--radius-pill': '9999px',
        });
    });
});
