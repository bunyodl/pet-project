import type { ReactNode } from 'react';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import type { FeatureName } from '@/shared/config/feature-flags/registry';

export function FeatureGate({
    name,
    children,
}: {
    name: FeatureName;
    children: ReactNode;
}) {
    return isFeatureEnabled(name) ? children : null;
}
