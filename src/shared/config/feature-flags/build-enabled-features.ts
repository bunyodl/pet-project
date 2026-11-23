import type { AppVariant } from '@/shared/config/env';
import {
    type FeatureName,
    featureFlags,
} from '@/shared/config/feature-flags/registry';

export function buildEnabledFeatures(
    variant: AppVariant,
): Record<FeatureName, boolean> {
    const entries = Object.entries(featureFlags).map(([name, sources]) => [
        name,
        sources[variant] !== 'off',
    ]);
    return Object.fromEntries(entries) as Record<FeatureName, boolean>;
}
