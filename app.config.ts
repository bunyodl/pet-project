import type { ConfigContext, ExpoConfig } from 'expo/config';

// Expo CLI loads this file without a TypeScript runner for its imports, so it
// stays self-contained: the variant table is not shared with src/.
const VARIANTS = {
    development: {
        name: 'Greyball Dev',
        identifier: 'com.greyball.app.dev',
        scheme: 'greyball-dev',
    },
    preview: {
        name: 'Greyball Stage',
        identifier: 'com.greyball.app.stage',
        scheme: 'greyball-stage',
    },
    production: {
        name: 'Greyball',
        identifier: 'com.greyball.app',
        scheme: 'greyball',
    },
} as const;

type Variant = keyof typeof VARIANTS;

function isVariant(value: string): value is Variant {
    return Object.hasOwn(VARIANTS, value);
}

function readVariant(): Variant {
    const value = process.env.APP_VARIANT ?? '';
    if (value === '') {
        return 'development';
    }
    if (!isVariant(value)) {
        throw new Error(
            `APP_VARIANT must be development, preview or production, got "${value}"`,
        );
    }
    return value;
}

function updatesFor(config: Partial<ExpoConfig>): ExpoConfig['updates'] {
    const projectId: unknown = config.extra?.eas?.projectId;
    if (typeof projectId === 'string' && projectId !== '') {
        return { url: `https://u.expo.dev/${projectId}` };
    }
    // No EAS project yet (GM-020 runs `eas init`): no update server to ask.
    return { enabled: false };
}

export default ({ config }: ConfigContext): ExpoConfig => {
    const { slug } = config;
    if (!slug) {
        throw new Error('app.json must set expo.slug');
    }
    const variant = VARIANTS[readVariant()];

    return {
        ...config,
        slug,
        name: variant.name,
        scheme: variant.scheme,
        ios: { ...config.ios, bundleIdentifier: variant.identifier },
        android: { ...config.android, package: variant.identifier },
        runtimeVersion: { policy: 'appVersion' },
        updates: updatesFor(config),
    };
};
