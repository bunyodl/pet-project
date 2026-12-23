import { useFocusEffect, useRouter, useSegments } from 'expo-router';
import type { ReactNode } from 'react';

import { isGatedOff } from '@/app-shell/lib/is-gated-off';

import type { ScreenGate } from '@/shared/config/route-gates/screen-gate';
import { routes } from '@/shared/config/routes';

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
