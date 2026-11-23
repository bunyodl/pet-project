import type { FeatureSource } from '@/shared/config/feature-flags/feature-source';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';
import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import type { FeatureName } from '@/shared/config/feature-flags/registry';

export function useFeature(name: FeatureName): {
    enabled: boolean;
    source: FeatureSource;
} {
    return { enabled: isFeatureEnabled(name), source: getFeatureSource(name) };
}
