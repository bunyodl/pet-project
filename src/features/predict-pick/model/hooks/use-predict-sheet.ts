import { useIsFocused } from 'expo-router';
import { useState } from 'react';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { useCurrentPath } from '@/shared/hooks/use-current-path';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import type { FocusTarget } from '@/shared/ui/overlay-layer';
import { showToast } from '@/shared/ui/show-toast';

import { usePendingPick } from './use-pending-pick';

const SIGN_IN_UNAVAILABLE_MESSAGE =
    "Picks need an account, and sign-in isn't open yet. Check back soon.";

function canGuestSignIn(): boolean {
    return isFeatureEnabled('signIn') || isFeatureEnabled('signUp');
}

export function usePredictSheet() {
    const [fightId, setFightId] = useState<number | null>(null);
    const [eventSlug, setEventSlug] = useState<string | null>(null);
    const [waitingDismissed, setWaitingDismissed] = useState(false);
    const [opener, setOpener] = useState<FocusTarget>();
    const { data: user } = useGetCurrentUser();
    const pending = usePendingPick();
    const returnTo = useCurrentPath();
    const focused = useIsFocused();
    const waiting = user && pending && pending.returnTo === returnTo && focused ? pending : null;
    const requested =
        fightId === null && !waitingDismissed && waiting
            ? { fightId: waiting.fightId, eventSlug: waiting.eventSlug }
            : { fightId, eventSlug };
    const canOpen = user !== undefined && (user !== null || canGuestSignIn());
    const target = canOpen ? requested : { fightId: null, eventSlug };

    return {
        open: ({
            fightId: id,
            eventSlug: slug,
            opener: from,
        }: {
            fightId: number;
            eventSlug?: string;
            opener?: FocusTarget;
        }) => {
            if (user === null && !canGuestSignIn()) {
                showToast({ message: SIGN_IN_UNAVAILABLE_MESSAGE });
                return;
            }
            setEventSlug(slug ?? null);
            setOpener(from);
            setFightId(id);
        },
        sheetProps: {
            ...target,
            returnTo,
            returnFocusRef: opener,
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
