import type { ConfigContext, ExpoConfig } from 'expo/config';

// Expo CLI loads this file without a TypeScript runner for its imports, so it
// stays self-contained: the variant table is not shared with src/.
const VARIANTS = {
    development: {
        name: 'Greyball Dev',
        identifier: 'com.greyball.app.dev',
        scheme: 'greyball-dev',
        iconSuffix: '-dev',
    },
    preview: {
        name: 'Greyball Stage',
        identifier: 'com.greyball.app.stage',
        scheme: 'greyball-stage',
        iconSuffix: '-stage',
    },
    production: {
        name: 'Greyball',
        identifier: 'com.greyball.app',
        scheme: 'greyball',
        iconSuffix: '',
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

const imagePath = (name: string, suffix: string) =>
    `./assets/images/${name}${suffix}.png`;

// Dev and Stage carry a DEV / STAGE badge; production keeps the base files.
function withVariantImages(
    config: Partial<ExpoConfig>,
    suffix: string,
): Partial<ExpoConfig> {
    if (suffix === '') {
        return config;
    }
    const isSplash = (plugin: unknown) =>
        Array.isArray(plugin) && plugin[0] === 'expo-splash-screen';
    if (!config.plugins?.some(isSplash)) {
        throw new Error(
            'expo-splash-screen plugin entry not found in app.json',
        );
    }
    const plugins = config.plugins.map(
        (plugin): (typeof config.plugins)[number] =>
            Array.isArray(plugin) && isSplash(plugin)
                ? [
                      'expo-splash-screen',
                      { ...plugin[1], image: imagePath('splash-icon', suffix) },
                  ]
                : plugin,
    );
    return {
        ...config,
        icon: imagePath('icon', suffix),
        android: {
            ...config.android,
            adaptiveIcon: {
                ...config.android?.adaptiveIcon,
                foregroundImage: imagePath('android-icon-foreground', suffix),
            },
        },
        plugins,
    };
}

const SENTRY_PLUGIN = '@sentry/react-native/expo';

function withCrashReporting(config: Partial<ExpoConfig>): Partial<ExpoConfig> {
    if (!process.env.EXPO_PUBLIC_SENTRY_DSN) {
        return config;
    }
    return { ...config, plugins: [...(config.plugins ?? []), SENTRY_PLUGIN] };
}

export default ({ config }: ConfigContext): ExpoConfig => {
    const { slug } = config;
    if (!slug) {
        throw new Error('app.json must set expo.slug');
    }
    const variant = VARIANTS[readVariant()];
    const base = withCrashReporting(
        withVariantImages(config, variant.iconSuffix),
    );

    return {
        ...base,
        slug,
        name: variant.name,
        scheme: variant.scheme,
        ios: {
            ...base.ios,
            bundleIdentifier: variant.identifier,
            usesAppleSignIn: true,
        },
        android: { ...base.android, package: variant.identifier },
        runtimeVersion: { policy: 'appVersion' },
        updates: updatesFor(config),
    };
};
