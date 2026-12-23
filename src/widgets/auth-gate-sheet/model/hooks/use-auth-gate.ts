import { useState } from 'react';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import type { FocusTarget } from '@/shared/ui/overlay-layer';

import type { AuthGateIntent } from '../../config/auth-gate-copy';

interface GateState {
    intent: AuthGateIntent | null;
    open: boolean;
    opener?: FocusTarget;
}

export function useAuthGate() {
    const { data: user } = useGetCurrentUser();
    const [state, setState] = useState<GateState>({
        intent: null,
        open: false,
    });

    function guard(intent: AuthGateIntent, action: () => unknown, opener?: FocusTarget) {
        if (user) {
            action();
            return;
        }
        if (user === undefined) {
            return;
        }
        if (!isFeatureEnabled('signIn') && !isFeatureEnabled('signUp')) {
            return;
        }
        setState({ intent, open: true, opener });
    }

    return {
        guard,
        sheetProps: {
            intent: state.intent,
            open: state.open,
            returnFocusRef: state.opener,
            onClose: () => setState(current => ({ ...current, open: false })),
        },
    };
}
