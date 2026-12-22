/**
 * @jest-environment node
 */
import { buildEnabledFeatures } from '@/shared/config/feature-flags/build-enabled-features';
import { featureFlags } from '@/shared/config/feature-flags/registry';

import {
    compareConfig,
    summarizeResolved,
} from '../../../scripts/variants/lib/compare-config.mjs';
import { flagsFor } from '../../../scripts/variants/lib/flags-for.mjs';
import { expectedVariant } from '../../../scripts/variants/lib/variant-table.mjs';

const stageExpected = expectedVariant('preview', { productionApiUrl: null });

const stagePublicConfig = {
    name: 'Greyball Stage',
    scheme: 'greyball-stage',
    icon: './assets/images/icon-stage.png',
    ios: { bundleIdentifier: 'com.greyball.app.stage' },
    android: {
        package: 'com.greyball.app.stage',
        adaptiveIcon: {
            foregroundImage:
                './assets/images/android-icon-foreground-stage.png',
        },
    },
    plugins: [
        'expo-router',
        [
            'expo-splash-screen',
            { image: './assets/images/splash-icon-stage.png' },
        ],
        'expo-notifications',
        ['expo-local-authentication', { faceIDPermission: 'Face ID' }],
    ],
    runtimeVersion: { policy: 'appVersion' },
    updates: { url: 'https://u.expo.dev/project-id' },
};

const stageIntrospect = {
    ios: {
        infoPlist: {
            CFBundleURLTypes: [{ CFBundleURLSchemes: ['greyball-stage'] }],
            NSFaceIDUsageDescription: 'Face ID',
        },
        entitlements: {
            'com.apple.developer.applesignin': ['Default'],
            'aps-environment': 'development',
        },
    },
};

const stageProfile = {
    channel: 'preview',
    env: {
        APP_VARIANT: 'preview',
        EXPO_PUBLIC_APP_VARIANT: 'preview',
        EXPO_PUBLIC_API_URL: 'https://stage.api.greyball.com/api/v1',
        EXPO_PUBLIC_WEB_ORIGIN: 'https://www.stage.greyball.com',
    },
};

const resolve = (publicConfig: object, profile: object) =>
    summarizeResolved({
        publicConfig,
        introspect: stageIntrospect,
        profile,
        fileExists: () => true,
    });

describe('variant config check', () => {
    it('finds no difference when the Stage config matches the table', () => {
        const resolved = resolve(stagePublicConfig, stageProfile);
        expect(compareConfig(stageExpected, resolved)).toEqual([]);
    });

    it('lists a wrong scheme, a dev API host and a missing plugin', () => {
        const publicConfig = {
            ...stagePublicConfig,
            scheme: 'greyball',
            plugins: stagePublicConfig.plugins.slice(0, 2),
        };
        const profile = {
            ...stageProfile,
            env: {
                ...stageProfile.env,
                EXPO_PUBLIC_API_URL: 'https://dev.api.greyball.com/api/v1',
            },
        };
        const fields = compareConfig(
            stageExpected,
            resolve(publicConfig, profile),
        ).map(difference => difference.field);
        expect(fields).toEqual(['scheme', 'apiUrl', 'apiHost', 'plugins']);
    });

    it.each(['development', 'preview', 'production'] as const)(
        'takes the %s flags from the registry',
        variant => {
            const flags = flagsFor(variant, featureFlags);
            const enabled = Object.entries(buildEnabledFeatures(variant))
                .filter(([, on]) => on)
                .map(([name]) => name);
            expect(flags.enabled).toEqual(enabled);
            expect(flags.mock.length > 0).toBe(variant === 'development');
        },
    );
});
