import { env } from '@/shared/config/env';
import { buildEnabledFeatures } from '@/shared/config/feature-flags/build-enabled-features';

// Each core feature: true when this build shows it (source `api` or `mock`).
export const enabledFeatures = buildEnabledFeatures(
    env.EXPO_PUBLIC_APP_VARIANT,
);
