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
    const [eventSlug, setEventSlug] = useState<string | null>(null);
    const [waitingDismissed, setWaitingDismissed] = useState(false);
    const { data: user } = useGetCurrentUser();
    const pending = usePendingPick();
    const returnTo = useCurrentPath();
    const focused = useIsFocused();
    const waiting = user && pending && pending.returnTo === returnTo && focused ? pending : null;
    const target =
        fightId === null && !waitingDismissed && waiting
            ? { fightId: waiting.fightId, eventSlug: waiting.eventSlug }
            : { fightId, eventSlug };

    return {
        open: ({ fightId: id, eventSlug: slug }: { fightId: number; eventSlug?: string }) => {
            if (user === undefined) {
                return;
            }
            if (user === null && !canGuestSignIn()) {
                return;
            }
            setEventSlug(slug ?? null);
            setFightId(id);
        },
        sheetProps: {
            ...target,
            returnTo,
            onFightChange: (id: number) => {
                setEventSlug(target.eventSlug);
                setFightId(id);
            },
            onClose: () => {
                if (waiting !== null) {
                    setWaitingDismissed(true);
                }
                setFightId(null);
            },
        },
    };
}
