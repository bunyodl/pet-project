/**
 * @jest-environment node
 */
// tsconfig limits global types to jest; this Node-side test needs Node's.
/// <reference types="node" />
import fs from 'node:fs';
import path from 'node:path';

import type { ConfigContext, ExpoConfig } from 'expo/config';

import appConfig from '../../../app.config';

const repoRoot = path.resolve(__dirname, '../../..');
const { expo: staticConfig } = JSON.parse(
    fs.readFileSync(path.join(repoRoot, 'app.json'), 'utf8'),
) as { expo: Partial<ExpoConfig> };

function resolve(
    variant: string | undefined,
    config: Partial<ExpoConfig> = staticConfig,
): ExpoConfig {
    if (variant === undefined) {
        delete process.env.APP_VARIANT;
    } else {
        process.env.APP_VARIANT = variant;
    }
    const context: ConfigContext = {
        projectRoot: repoRoot,
        staticConfigPath: path.join(repoRoot, 'app.json'),
        packageJsonPath: path.join(repoRoot, 'package.json'),
        config,
    };
    return appConfig(context);
}

const savedVariant = process.env.APP_VARIANT;

afterEach(() => {
    if (savedVariant === undefined) {
        delete process.env.APP_VARIANT;
    } else {
        process.env.APP_VARIANT = savedVariant;
    }
});

describe('app.config.ts', () => {
    it.each([
        {
            variant: 'development',
            name: 'Greyball Dev',
            scheme: 'greyball-dev',
            identifier: 'com.greyball.app.dev',
        },
        {
            variant: 'preview',
            name: 'Greyball Stage',
            scheme: 'greyball-stage',
            identifier: 'com.greyball.app.stage',
        },
        {
            variant: 'production',
            name: 'Greyball',
            scheme: 'greyball',
            identifier: 'com.greyball.app',
        },
    ])('resolves the $variant variant', ({ variant, name, scheme, identifier }) => {
        const config = resolve(variant);
        expect(config.name).toBe(name);
        expect(config.scheme).toBe(scheme);
        expect(config.ios?.bundleIdentifier).toBe(identifier);
        expect(config.android?.package).toBe(identifier);
        expect(config.android?.allowBackup).toBe(false);
        expect(config.ios?.config?.usesNonExemptEncryption).toBe(false);
        expect(config.runtimeVersion).toEqual({ policy: 'fingerprint' });
    });

    it.each([
        ['unset', undefined],
        ['empty', ''],
    ])('uses the development variant when APP_VARIANT is %s', (_label, value) => {
        const config = resolve(value);
        expect(config.name).toBe('Greyball Dev');
        expect(config.scheme).toBe('greyball-dev');
        expect(config.ios?.bundleIdentifier).toBe('com.greyball.app.dev');
        expect(config.android?.package).toBe('com.greyball.app.dev');
    });

    it('throws on an unknown variant', () => {
        expect(() => resolve('staging')).toThrow(
            'APP_VARIANT must be development, preview or production, got "staging"',
        );
    });

    it('turns updates off without an EAS project id', () => {
        const config = resolve('development', {
            ...staticConfig,
            extra: undefined,
        });
        expect(config.updates).toEqual({ enabled: false });
    });

    it('points updates at the committed EAS project', () => {
        const projectId: unknown = staticConfig.extra?.eas?.projectId;
        expect(typeof projectId).toBe('string');
        expect(resolve('development').updates).toEqual({
            url: `https://u.expo.dev/${String(projectId)}`,
        });
    });

    it('points updates at the EAS project when it has an id', () => {
        const config = resolve('development', {
            ...staticConfig,
            extra: { eas: { projectId: 'test-id' } },
        });
        expect(config.updates).toEqual({ url: 'https://u.expo.dev/test-id' });
        expect(config.extra).toEqual({ eas: { projectId: 'test-id' } });
    });

    it('keeps the static iOS and Android settings', () => {
        const config = resolve('production');
        expect(config.slug).toBe(staticConfig.slug);
        expect(config.ios?.supportsTablet).toBe(false);
        expect(config.android?.adaptiveIcon).toEqual(staticConfig.android?.adaptiveIcon);
        expect(config.plugins).toEqual([
            ...(staticConfig.plugins ?? []).map(plugin =>
                plugin === 'expo-notifications'
                    ? ['expo-notifications', { mode: 'production' }]
                    : plugin,
            ),
            ['expo-dev-client', { addGeneratedScheme: false }],
        ]);
    });

    it.each(['preview', 'production'])(
        'gives the %s build production push and no dev-client scheme',
        variant => {
            const plugins = resolve(variant).plugins ?? [];
            expect(plugins).toContainEqual(['expo-notifications', { mode: 'production' }]);
            expect(plugins).not.toContain('expo-notifications');
            expect(plugins).toContainEqual(['expo-dev-client', { addGeneratedScheme: false }]);
        },
    );

    it('leaves push and the dev-client scheme at their defaults in development', () => {
        const plugins = resolve('development').plugins ?? [];
        expect(plugins).toContain('expo-notifications');
        expect(
            plugins.some(plugin => Array.isArray(plugin) && plugin[0] === 'expo-dev-client'),
        ).toBe(false);
    });

    it.each([
        ['development', 'Greyball Dev', '-dev'],
        ['preview', 'Greyball Stage', '-stage'],
        ['production', 'Greyball', ''],
    ])('uses the %s icon files', (variant, name, suffix) => {
        const config = resolve(variant);
        const splash = config.plugins?.find(
            plugin => Array.isArray(plugin) && plugin[0] === 'expo-splash-screen',
        );
        const images = [
            config.icon,
            config.android?.adaptiveIcon?.foregroundImage,
            Array.isArray(splash) ? splash[1].image : undefined,
        ];
        expect(images).toEqual([
            `./assets/images/icon${suffix}.png`,
            `./assets/images/android-icon-foreground${suffix}.png`,
            `./assets/images/splash-icon${suffix}.png`,
        ]);
        for (const image of images) {
            expect(fs.existsSync(path.join(repoRoot, String(image)))).toBe(true);
        }
        expect(config.name).toBe(name);
        expect(config.android?.adaptiveIcon?.monochromeImage).toBe(
            './assets/images/android-icon-monochrome.png',
        );
        expect(config.android?.adaptiveIcon?.backgroundColor).toBe('#ffffff');
        expect(config.android?.adaptiveIcon?.backgroundImage).toBeUndefined();
        expect(config.ios?.icon).toBeUndefined();
    });

    it('throws when the splash plugin entry is missing', () => {
        expect(() =>
            resolve('development', {
                ...staticConfig,
                plugins: ['expo-router'],
            }),
        ).toThrow('expo-splash-screen plugin entry not found in app.json');
    });
});
