import type { ConfigContext, ExpoConfig } from 'expo/config';

// Expo CLI loads this file without a TypeScript runner for its imports, so it
// stays self-contained: the variant table is not shared with src/.
const VARIANTS = {
    development: {
        name: 'Greyball Dev',
        identifier: 'com.greyball.app.dev',
        scheme: 'greyball-dev',
        iconSuffix: '-dev',
        release: false,
    },
    preview: {
        name: 'Greyball Stage',
        identifier: 'com.greyball.app.stage',
        scheme: 'greyball-stage',
        iconSuffix: '-stage',
        release: true,
    },
    production: {
        name: 'Greyball',
        identifier: 'com.greyball.app',
        scheme: 'greyball',
        iconSuffix: '',
        release: true,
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
        throw new Error(`APP_VARIANT must be development, preview or production, got "${value}"`);
    }
    return value;
}

function updatesFor(config: Partial<ExpoConfig>): ExpoConfig['updates'] {
    const projectId: unknown = config.extra?.eas?.projectId;
    if (typeof projectId === 'string' && projectId !== '') {
        return { url: `https://u.expo.dev/${projectId}` };
    }
    // No EAS project id in app.json: no update server to ask.
    return { enabled: false };
}

const imagePath = (name: string, suffix: string) => `./assets/images/${name}${suffix}.png`;

// Dev and Stage carry a DEV / STAGE badge; production keeps the base files.
function withVariantImages(config: Partial<ExpoConfig>, suffix: string): Partial<ExpoConfig> {
    if (suffix === '') {
        return config;
    }
    const isSplash = (plugin: unknown) =>
        Array.isArray(plugin) && plugin[0] === 'expo-splash-screen';
    if (!config.plugins?.some(isSplash)) {
        throw new Error('expo-splash-screen plugin entry not found in app.json');
    }
    const plugins = config.plugins.map((plugin): (typeof config.plugins)[number] =>
        Array.isArray(plugin) && isSplash(plugin)
            ? ['expo-splash-screen', { ...plugin[1], image: imagePath('splash-icon', suffix) }]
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

type Plugin = NonNullable<ExpoConfig['plugins']>[number];

const RELEASE_PLUGINS: Record<string, Plugin> = {
    'expo-notifications': ['expo-notifications', { mode: 'production' }],
};
const RELEASE_DEV_CLIENT: Plugin = ['expo-dev-client', { addGeneratedScheme: false }];

function withReleasePlugins(config: Partial<ExpoConfig>, release: boolean): Partial<ExpoConfig> {
    if (!release) {
        return config;
    }
    const plugins = (config.plugins ?? []).map(plugin =>
        typeof plugin === 'string' ? (RELEASE_PLUGINS[plugin] ?? plugin) : plugin,
    );
    return { ...config, plugins: [...plugins, RELEASE_DEV_CLIENT] };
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
        withReleasePlugins(withVariantImages(config, variant.iconSuffix), variant.release),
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
            config: { ...base.ios?.config, usesNonExemptEncryption: false },
        },
        android: { ...base.android, package: variant.identifier, allowBackup: false },
        runtimeVersion: { policy: 'fingerprint' },
        updates: updatesFor(config),
    };
};
