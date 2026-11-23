import { PortalHost } from '@rn-primitives/portal';
import type { ReactNode } from 'react';

import { Toaster } from '@/shared/ui/sonner';

export function OverlayProvider({ children }: { children: ReactNode }) {
    return (
        <>
            {children}
            <PortalHost />
            <Toaster />
        </>
    );
}
