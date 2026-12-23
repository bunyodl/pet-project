import { useState } from 'react';

import type { EventDetailsResponse } from '@/entities/event';
import { getPredictionLockDate, type UserEventPrediction } from '@/entities/prediction';

import { routes } from '@/shared/config/routes';
import { announce } from '@/shared/lib/announce';
import type { UserDetails } from '@/shared/lib/session/auth-types';
import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

import { buildLockAnnouncement } from '../../lib/build-lock-announcement';
import type { PendingPick } from '../../types/pending-pick.type';
import type { ReadyPick } from '../../types/predict-pick.type';
import { savePendingPick } from '../pending-pick-store';
import { useConfirmPendingPick } from './use-confirm-pending-pick';
import { usePendingPick } from './use-pending-pick';

type Step =
    | { kind: 'pick' }
    | { kind: 'saved'; pick: ReadyPick }
    | { kind: 'waiting' }
    | { kind: 'done'; firstPick: boolean; winnerId: number };

interface UseSheetStepParams {
    event: EventDetailsResponse;
    fight: FightDetailsResponse;
    user: UserDetails | null | undefined;
    saved: UserEventPrediction | undefined;
    vibration: boolean;
    returnTo: string | undefined;
    onFightChange: (fightId: number) => void;
    onClose: () => void;
}

export function useSheetStep({
    event,
    fight,
    user,
    saved,
    vibration,
    returnTo,
    onFightChange,
    onClose,
}: UseSheetStepParams) {
    const stored = usePendingPick();
    const [step, setStep] = useState<Step | null>(null);
    const [sent, setSent] = useState<PendingPick | null>(null);
    const pending = (stored?.fightId === fight.id ? stored : null) ?? sent;
    const current: Step = step ?? (user && pending ? { kind: 'waiting' } : { kind: 'pick' });
    const { sending, confirm } = useConfirmPendingPick({
        pick: user ? pending : null,
        saved,
        vibration,
        onStart: pick => {
            setSent(pick);
            setStep({ kind: 'waiting' });
            onFightChange(fight.id);
        },
        onConfirmed: (firstPick, confirmed) => {
            setStep({ kind: 'done', firstPick, winnerId: confirmed.winnerId });
            announce(buildLockAnnouncement(fight, confirmed));
        },
        onExpired: onClose,
    });

    function saveForLater(pick: ReadyPick) {
        void savePendingPick({
            eventSlug: event.slug,
            fightId: fight.id,
            ...pick,
            savedAt: new Date(Date.now()).toISOString(),
            lockAt: getPredictionLockDate(event)?.getTime() ?? null,
            returnTo: returnTo ?? String(routes.fight(String(fight.id))),
        });
        setStep({ kind: 'saved', pick });
    }

    function pickHandler() {
        if (user === null) {
            return saveForLater;
        }
        if (user && pending) {
            return (pick: ReadyPick) => void confirm(pick);
        }
        return undefined;
    }

    return {
        step: current,
        pending,
        sending,
        onPickReady: pickHandler(),
        change: () => setStep({ kind: 'pick' }),
        confirm: () => void confirm(),
    };
}
