import { PortalHost } from '@rn-primitives/portal';
import type { ReactNode } from 'react';

import { Toaster } from '@/shared/ui/sonner';

// Toaster is last so toasts draw above everything the portal host shows.
export function OverlayProvider({ children }: { children: ReactNode }) {
    return (
        <>
            {children}
            <PortalHost />
            <Toaster />
        </>
    );
}
