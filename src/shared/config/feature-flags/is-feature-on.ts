import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';
import type { FeatureName } from '@/shared/config/feature-flags/registry';

export function isFeatureOn(name: FeatureName): boolean {
    return getFeatureSource(name) !== 'off';
}
