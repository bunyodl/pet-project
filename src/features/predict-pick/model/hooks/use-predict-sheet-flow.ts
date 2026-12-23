import { useGetFightPredictionStats, useGetUserEventPredictions } from '@/entities/prediction';

import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import { useNow } from '@/shared/hooks/use-now';

import { CLOCK_STEP_MS } from '../../config/pick-rules';
import type { PredictSheetContentProps } from '../../types/predict-sheet-content.type';
import { useSheetStep } from './use-sheet-step';

export function usePredictSheetFlow({
    event,
    fight,
    settings,
    returnTo,
    onFightChange,
    onClose,
}: PredictSheetContentProps) {
    const now = useNow(CLOCK_STEP_MS);
    const { data: user } = useGetCurrentUser();
    const { data: stats } = useGetFightPredictionStats(fight.id, true);
    const userPicksQuery = useGetUserEventPredictions(event.slug);
    const picks = userPicksQuery.data?.predictions ?? [];
    const picksSettled = user !== undefined && !userPicksQuery.isLoading && !userPicksQuery.isError;
    const saved = picks.find(({ fightId }) => fightId === fight.id);
    const flow = useSheetStep({
        event,
        fight,
        user,
        saved,
        vibration: settings.vibration,
        returnTo,
        onFightChange,
        onClose,
    });

    return { now, user, stats, picks, picksSettled, saved, flow };
}
