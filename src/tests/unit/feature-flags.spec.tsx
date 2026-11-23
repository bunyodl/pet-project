import { renderHook, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

import { env } from '@/shared/config/env';
import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { featureFlags } from '@/shared/config/feature-flags/registry';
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

    it('keeps penalties off in every variant', () => {
        expect(Object.values(featureFlags.penalties)).toEqual([
            'off',
            'off',
            'off',
        ]);
    });

    it('reads the app variant', async () => {
        jest.replaceProperty(env, 'EXPO_PUBLIC_APP_VARIANT', 'development');
        const dev = await renderHook(() => useFeature('seasonLeaderboard'));
        expect(dev.result.current).toEqual({ enabled: true, source: 'mock' });

        jest.replaceProperty(env, 'EXPO_PUBLIC_APP_VARIANT', 'production');
        const prod = await renderHook(() => useFeature('seasonLeaderboard'));
        expect(prod.result.current).toEqual({ enabled: false, source: 'off' });
    });

    it('renders the children only when the feature is on', async () => {
        jest.replaceProperty(env, 'EXPO_PUBLIC_APP_VARIANT', 'preview');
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
