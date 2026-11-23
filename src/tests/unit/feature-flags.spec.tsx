import { renderHook, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import { buildEnabledFeatures } from '@/shared/config/feature-flags/build-enabled-features';
import { enabledFeatures } from '@/shared/config/feature-flags/enabled-features';
import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import {
    type FeatureName,
    featureFlags,
} from '@/shared/config/feature-flags/registry';
import { useFeature } from '@/shared/config/feature-flags/use-feature';

import { renderWithProviders } from '@/tests/mocks/render-with-providers';

describe('feature flags', () => {
    afterEach(() => jest.restoreAllMocks());

    it('enables no mock source in preview or production', () => {
        for (const sources of Object.values(featureFlags)) {
            expect(sources.preview).not.toBe('mock');
            expect(sources.production).not.toBe('mock');
        }
    });

    it('keeps the unfinished features off in every variant', () => {
        const offEverywhere: FeatureName[] = [
            'penalties',
            'googleSignIn',
            'appleSignIn',
        ];
        for (const name of offEverywhere) {
            expect(Object.values(featureFlags[name])).toEqual([
                'off',
                'off',
                'off',
            ]);
        }
        expect(featureFlags.sharedTransitions.preview).toBe('off');
        expect(featureFlags.sharedTransitions.production).toBe('off');
    });

    it('uses the real api in every variant for the real features', () => {
        const real: FeatureName[] = [
            'events',
            'predictions',
            'signIn',
            'faceId',
            'recap',
            'guestPrompt',
            'securitySettings',
            'accountDeletion',
            'fightScreen',
            'myPredictions',
            'home',
            'onboarding',
        ];
        for (const name of real) {
            expect(Object.values(featureFlags[name])).toEqual([
                'api',
                'api',
                'api',
            ]);
        }
    });

    it('enables exactly the api and mock sources', () => {
        for (const variant of [
            'development',
            'preview',
            'production',
        ] as const) {
            const enabled = buildEnabledFeatures(variant);
            for (const [name, sources] of Object.entries(featureFlags)) {
                expect(enabled[name as FeatureName]).toBe(
                    sources[variant] === 'api' || sources[variant] === 'mock',
                );
            }
        }
    });

    it('maps api and mock to true and off to false per variant', () => {
        const dev = buildEnabledFeatures('development');
        const stage = buildEnabledFeatures('preview');
        const production = buildEnabledFeatures('production');

        expect(Object.keys(dev)).toEqual(Object.keys(featureFlags));
        expect(dev.seasonLeaderboard).toBe(true);
        expect(stage.seasonLeaderboard).toBe(false);
        expect(production.seasonLeaderboard).toBe(false);
        expect(dev.events).toBe(true);
        expect(production.events).toBe(true);
        expect(dev.penalties).toBe(false);
    });

    it('reads the map for the current build', async () => {
        jest.replaceProperty(enabledFeatures, 'explore', false);
        jest.replaceProperty(enabledFeatures, 'wrapped', true);

        expect(isFeatureEnabled('explore')).toBe(false);
        const wrapped = await renderHook(() => useFeature('wrapped'));
        expect(wrapped.result.current.enabled).toBe(true);
    });

    it('renders the children only when the feature is enabled', async () => {
        jest.replaceProperty(enabledFeatures, 'predictions', true);
        jest.replaceProperty(enabledFeatures, 'wrapped', false);
        await renderWithProviders(
            <>
                <FeatureGate name="predictions">
                    <Text>predictions</Text>
                </FeatureGate>
                <FeatureGate name="wrapped">
                    <Text>wrapped</Text>
                </FeatureGate>
            </>,
        );

        expect(screen.getByText('predictions')).toBeTruthy();
        expect(screen.queryByText('wrapped')).toBeNull();
    });
});
