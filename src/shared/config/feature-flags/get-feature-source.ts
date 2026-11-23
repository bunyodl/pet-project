import { env } from '@/shared/config/env';
import type { FeatureSource } from '@/shared/config/feature-flags/feature-source';
import {
    type FeatureName,
    featureFlags,
} from '@/shared/config/feature-flags/registry';

export function getFeatureSource(name: FeatureName): FeatureSource {
    return featureFlags[name][env.EXPO_PUBLIC_APP_VARIANT];
}
