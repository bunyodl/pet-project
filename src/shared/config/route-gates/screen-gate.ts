import type { FeatureName } from '@/shared/config/feature-flags/registry';

export interface ScreenGate {
    flag: FeatureName;
    screens: string[];
}
