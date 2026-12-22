import { hostOf } from './variant-table.mjs';

const pluginName = plugin => (Array.isArray(plugin) ? plugin[0] : plugin);

function splashImageOf(plugins) {
    const splash = plugins.find(
        plugin => pluginName(plugin) === 'expo-splash-screen',
    );
    return Array.isArray(splash) ? (splash[1]?.image ?? null) : null;
}

function iosUrlSchemesOf(introspect) {
    const types = introspect?.ios?.infoPlist?.CFBundleURLTypes ?? [];
    return types.flatMap(type => type.CFBundleURLSchemes ?? []);
}

function agreeing(first, second) {
    return first === second ? first : `${first} / ${second}`;
}

// Flattens `expo config` (public and introspect) and the EAS profile into the expectedVariant shape.
export function summarizeResolved({
    publicConfig,
    introspect,
    profile,
    fileExists,
}) {
    const env = profile?.env ?? {};
    const plugins = publicConfig.plugins ?? [];
    const entitlements = introspect?.ios?.entitlements ?? {};
    const images = {
        icon: publicConfig.icon ?? null,
        androidIcon:
            publicConfig.android?.adaptiveIcon?.foregroundImage ?? null,
        splashImage: splashImageOf(plugins),
    };
    const updates = publicConfig.updates ?? {};
    return {
        appName: publicConfig.name ?? null,
        bundleIdentifier: publicConfig.ios?.bundleIdentifier ?? null,
        androidPackage: publicConfig.android?.package ?? null,
        scheme: publicConfig.scheme ?? null,
        iosUrlSchemes: iosUrlSchemesOf(introspect),
        apiUrl: env.EXPO_PUBLIC_API_URL ?? null,
        apiHost: hostOf(env.EXPO_PUBLIC_API_URL),
        webOrigin: env.EXPO_PUBLIC_WEB_ORIGIN ?? null,
        envVariant: agreeing(env.APP_VARIANT, env.EXPO_PUBLIC_APP_VARIANT),
        ...images,
        imagesOnDisk: Object.values(images).every(
            file => file !== null && fileExists(file),
        ),
        updatesEnabled:
            updates.enabled !== false &&
            typeof updates.url === 'string' &&
            updates.url.startsWith('https://u.expo.dev/'),
        updatesChannel: profile?.channel ?? null,
        runtimeVersion: publicConfig.runtimeVersion?.policy ?? null,
        plugins: plugins.map(pluginName),
        appleSignIn: Array.isArray(
            entitlements['com.apple.developer.applesignin'],
        ),
        pushEntitlement: typeof entitlements['aps-environment'] === 'string',
        faceIdUsage:
            typeof introspect?.ios?.infoPlist?.NSFaceIDUsageDescription ===
            'string',
    };
}

// Arrays in `expected` must all be present in `resolved`; every other field must be equal.
export function compareConfig(expected, resolved) {
    const differences = [];
    for (const [field, want] of Object.entries(expected)) {
        const got = resolved[field];
        if (Array.isArray(want)) {
            const have = Array.isArray(got) ? got : [];
            const missing = want.filter(item => !have.includes(item));
            if (missing.length > 0) {
                differences.push({
                    field,
                    expected: `includes ${missing.join(', ')}`,
                    actual: have.join(', ') || '(none)',
                });
            }
        } else if (got !== want) {
            differences.push({ field, expected: want, actual: got });
        }
    }
    return differences;
}
