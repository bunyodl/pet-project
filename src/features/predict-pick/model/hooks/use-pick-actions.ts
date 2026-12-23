import type { EventDetailsResponse } from '@/entities/event';
import { isPredictionsLocked, type UserEventPrediction } from '@/entities/prediction';

import { track } from '@/shared/lib/analytics/analytics';
import { announce } from '@/shared/lib/announce';
import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

import { buildLockAnnouncement } from '../../lib/build-lock-announcement';
import { buildPickLine } from '../../lib/build-pick-line';
import { pickableMethod } from '../../lib/pickable-method';
import type { ReadyPick } from '../../types/predict-pick.type';
import { usePickDraft } from './use-pick-draft';
import { useSubmitPick } from './use-submit-pick';

interface UsePickActionsParams {
    event: EventDetailsResponse;
    fight: FightDetailsResponse;
    saved: UserEventPrediction | undefined;
    initialChoice?: ReadyPick;
    vibration: boolean;
    onPickReady?: (pick: ReadyPick) => void;
}

function isEventClosed(event: EventDetailsResponse): boolean {
    return isPredictionsLocked({
        startsAt: event.startsAt,
        eventTime: event.time,
        eventDate: event.date,
        now: new Date(Date.now()),
    });
}

export function usePickActions({
    event,
    fight,
    saved,
    initialChoice,
    vibration,
    onPickReady,
}: UsePickActionsParams) {
    const draft = usePickDraft(saved, initialChoice);
    const { choice } = draft;
    const pickLine = buildPickLine(fight, choice);
    const { submit, pending } = useSubmitPick({
        fightId: fight.id,
        saved,
        vibration,
        onLocked: () => {
            draft.markLocked();
            announce(buildLockAnnouncement(fight, choice));
        },
    });
    const bout = { event_id: event.id, bout_id: fight.id };

    const chooseWinner = (winnerId: number) => {
        if (choice.winnerId === null) {
            track('pick_start', bout);
        }
        draft.chooseWinner(winnerId);
    };

    const lockIn = () => {
        const method = pickableMethod(choice.method);
        if (isEventClosed(event) || choice.winnerId === null || method === null) {
            return;
        }
        const pick = { winnerId: choice.winnerId, method };
        track('pick_submit', { ...bout, method: pick.method });
        if (onPickReady) {
            onPickReady(pick);
        } else {
            submit(pick);
        }
    };

    return { draft, choice, pickLine, pending, chooseWinner, lockIn };
}
