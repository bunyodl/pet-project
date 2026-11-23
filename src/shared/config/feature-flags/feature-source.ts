import type { AppVariant } from '@/shared/config/env';

export type FeatureSource = 'api' | 'mock' | 'off';

export type FeatureSources = Record<AppVariant, FeatureSource>;
