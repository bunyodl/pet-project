import * as Haptics from 'expo-haptics';
import { useState } from 'react';

import {
    type UserEventPrediction,
    useCreatePrediction,
    useGetUserPicks,
    useGetUserPredictionProfile,
    useUpdatePrediction,
} from '@/entities/prediction';

import { reportError } from '@/shared/lib/error-reporter';
import { requireOnline } from '@/shared/lib/offline/require-online';

import { isFirstPick } from '../../lib/is-first-pick';
import type { PendingPick } from '../../types/pending-pick.type';
import type { ReadyPick } from '../../types/predict-pick.type';
import { applyPendingPick, savePendingPick } from '../pending-pick-store';

const ACTIVE_PICKS_QUERY = { status: 'active', limit: 1, offset: 0 } as const;

interface UseConfirmPendingPickParams {
    pick: PendingPick | null;
    saved: UserEventPrediction | undefined;
    vibration: boolean;
    onStart: (pick: PendingPick) => void;
    onConfirmed: (firstPick: boolean, pick: ReadyPick) => void;
    onExpired: () => void;
}

export function useConfirmPendingPick({
    pick,
    saved,
    vibration,
    onStart,
    onConfirmed,
    onExpired,
}: UseConfirmPendingPickParams) {
    const [sending, setSending] = useState(false);
    const create = useCreatePrediction();
    const update = useUpdatePrediction();
    const enabled = pick !== null;
    const { data: profile } = useGetUserPredictionProfile({ enabled });
    const { data: activePicks } = useGetUserPicks(ACTIVE_PICKS_QUERY, {
        enabled,
    });

    function send({ fightId, winnerId, method }: PendingPick) {
        const body = { predictedWinnerId: winnerId, predictedMethod: method };
        return saved
            ? update.mutateAsync({ predictionId: saved.predictionId, body })
            : create.mutateAsync({ fightId, ...body });
    }

    async function confirm(choice?: ReadyPick) {
        if (pick === null || sending || !requireOnline()) {
            return;
        }
        const chosen = { ...pick, ...choice };
        onStart(chosen);
        const firstPick = isFirstPick({
            profile: profile?.profile,
            activeEventsCount: activePicks?.eventsCount,
        });
        setSending(true);
        try {
            if (choice) {
                await savePendingPick(chosen);
            }
            const result = await applyPendingPick(send);
            if (result === 'expired') {
                onExpired();
            }
            if (result !== 'applied') {
                return;
            }
            if (vibration) {
                void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            }
            onConfirmed(firstPick, chosen);
        } catch (error) {
            reportError(error, { source: 'confirm-pending-pick' });
        } finally {
            setSending(false);
        }
    }

    return { sending, confirm };
}
