import type { FeatureName } from '@/shared/config/feature-flags/registry';

export type ScreenGate = { flag: FeatureName; screens: string[] };
