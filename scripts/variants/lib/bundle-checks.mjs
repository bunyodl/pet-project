import { VARIANT_NAMES } from './variant-table.mjs';

// Seeded strings from src/shared/api/mock (two-factor backup codes, wrapped persona, season leaderboard).
export const MOCK_STRINGS = [
    '4F7K-2MQX',
    'The Underdog Whisperer',
    'Dana Whitfield',
    'Marcus Oyelaran',
];

export const devRouteMarkers = devRouteFiles =>
    devRouteFiles
        .filter(name => name.endsWith('.tsx') && name !== '_layout.tsx')
        .map(name => `./dev/${name}`);

const inlinedVariant = variant => `EXPO_PUBLIC_APP_VARIANT:"${variant}"`;

function present(text, markers) {
    return markers.filter(marker => text.includes(marker));
}

const escaped = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// A URL to the host, not the bare name: every bundle names the production host once, in the env guard.
export const containsHostUrl = (text, host) =>
    new RegExp(`//${escaped(host)}(?![A-Za-z0-9.-])`).test(text);

// One variant's bundle text against what it may and may not carry; apiHosts maps variant to API host.
export function bundleProblems({ variant, text, devRoutes, apiHosts }) {
    const problems = [];
    const mockFound = present(text, MOCK_STRINGS);
    const routesFound = present(text, devRoutes);
    const isDev = variant === 'development';
    if (isDev && mockFound.length !== MOCK_STRINGS.length) {
        const missing = MOCK_STRINGS.filter(item => !mockFound.includes(item));
        problems.push(`mock data missing: ${missing.join(', ')}`);
    }
    if (isDev && routesFound.length !== devRoutes.length) {
        const missing = devRoutes.filter(item => !routesFound.includes(item));
        problems.push(`dev routes missing: ${missing.join(', ')}`);
    }
    if (!isDev && mockFound.length > 0) {
        problems.push(`mock data shipped: ${mockFound.join(', ')}`);
    }
    if (!isDev && routesFound.length > 0) {
        problems.push(
            `dev routes shipped: ${routesFound.length} (${routesFound.slice(0, 3).join(', ')}, ...)`,
        );
    }
    const forbiddenHosts =
        variant === 'production'
            ? [apiHosts.development, apiHosts.preview]
            : [apiHosts.production];
    const urls = forbiddenHosts.filter(Boolean);
    for (const host of urls.filter(item => containsHostUrl(text, item))) {
        problems.push(`contains a URL to the API host ${host}`);
    }
    if (!text.includes(inlinedVariant(variant))) {
        problems.push(`app variant "${variant}" is not inlined`);
    }
    const others = VARIANT_NAMES.filter(name => name !== variant);
    for (const other of present(text, others.map(inlinedVariant))) {
        problems.push(`also inlines ${other}`);
    }
    return problems;
}
