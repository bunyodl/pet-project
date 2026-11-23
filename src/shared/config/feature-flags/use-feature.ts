import type { FeatureSource } from '@/shared/config/feature-flags/feature-source';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';
import type { FeatureName } from '@/shared/config/feature-flags/registry';

export function useFeature(name: FeatureName): {
    enabled: boolean;
    source: FeatureSource;
} {
    const source = getFeatureSource(name);
    return { enabled: source !== 'off', source };
}
