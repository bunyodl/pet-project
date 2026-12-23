import { PortalHost } from '@rn-primitives/portal';
import type { ReactNode } from 'react';

import { OverlayBackground } from '@/shared/ui/overlay-layer';
import { Toaster } from '@/shared/ui/sonner';

export function OverlayProvider({ children }: { children: ReactNode }) {
    return (
        <>
            <OverlayBackground>{children}</OverlayBackground>
            <PortalHost />
            <Toaster />
        </>
    );
}
