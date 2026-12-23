import { useFocusEffect, useRouter, useSegments } from 'expo-router';
import type { ReactNode } from 'react';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import type { ScreenGate } from '@/shared/config/route-gates/screen-gate';
import { routes } from '@/shared/config/routes';

function isGatedOff(gates: ScreenGate[], screen: string): boolean {
    return gates.some(
        ({ flag, screens }) =>
            !isFeatureEnabled(flag) &&
            (screens.includes(screen) || screens.includes(`${screen}/index`)),
    );
}

interface GatedOffExitProps {
    gates: ScreenGate[];
    children: ReactNode;
}

export function GatedOffExit({ gates, children }: GatedOffExitProps) {
    const router = useRouter();
    const segments: string[] = useSegments();
    const gatedOff = isGatedOff(gates, segments.slice(1).join('/'));

    useFocusEffect(() => {
        if (!gatedOff) {
            return;
        }
        if (router.canGoBack()) {
            router.back();
        } else {
            router.replace(routes.home);
        }
    });

    return gatedOff ? null : children;
}
