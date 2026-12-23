import { useIsFocused } from 'expo-router';
import { useState } from 'react';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { useCurrentPath } from '@/shared/hooks/use-current-path';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

import { usePendingPick } from './use-pending-pick';

function canGuestSignIn(): boolean {
    return isFeatureEnabled('signIn') || isFeatureEnabled('signUp');
}

export function usePredictSheet() {
    const [fightId, setFightId] = useState<number | null>(null);
    const [waitingDismissed, setWaitingDismissed] = useState(false);
    const { data: user } = useGetCurrentUser();
    const pending = usePendingPick();
    const returnTo = useCurrentPath();
    const focused = useIsFocused();
    const waitingFightId =
        user && pending && pending.returnTo === returnTo && focused ? pending.fightId : null;
    const openFightId = fightId ?? (waitingDismissed ? null : waitingFightId);

    return {
        open: ({ fightId: id }: { fightId: number }) => {
            if (user === undefined) {
                return;
            }
            if (user === null && !canGuestSignIn()) {
                return;
            }
            setFightId(id);
        },
        sheetProps: {
            fightId: openFightId,
            returnTo,
            onFightChange: setFightId,
            onClose: () => {
                if (waitingFightId !== null) {
                    setWaitingDismissed(true);
                }
                setFightId(null);
            },
        },
    };
}
