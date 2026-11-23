import type { ReactNode } from 'react';

import type { FeatureName } from '@/shared/config/feature-flags/registry';
import { useFeature } from '@/shared/config/feature-flags/use-feature';

export function FeatureGate({
    name,
    children,
}: {
    name: FeatureName;
    children: ReactNode;
}) {
    return useFeature(name).enabled ? children : null;
}
