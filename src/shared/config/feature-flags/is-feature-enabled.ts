import { enabledFeatures } from '@/shared/config/feature-flags/enabled-features';
import type { FeatureName } from '@/shared/config/feature-flags/registry';

export function isFeatureEnabled(name: FeatureName): boolean {
    return enabledFeatures[name];
}
