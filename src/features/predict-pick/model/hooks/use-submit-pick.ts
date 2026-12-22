import { useQueryClient } from '@tanstack/react-query';
import * as Haptics from 'expo-haptics';
import { useState } from 'react';

import {
    type PredictedMethod,
    predictionQueryKeys,
    type UserEventPrediction,
    useCreatePrediction,
    useUpdatePrediction,
} from '@/entities/prediction';

import { requireOnline } from '@/shared/lib/offline/require-online';

type UseSubmitPickParams = {
    eventSlug: string;
    fightId: number;
    saved: UserEventPrediction | undefined;
    vibration: boolean;
    onLocked: () => void;
};

type PickToSend = { winnerId: number; method: PredictedMethod };

export function useSubmitPick({
    eventSlug,
    fightId,
    saved,
    vibration,
    onLocked,
}: UseSubmitPickParams) {
    const queryClient = useQueryClient();
    const create = useCreatePrediction();
    const update = useUpdatePrediction();
    const [settling, setSettling] = useState(false);

    async function refresh() {
        await Promise.all(
            [
                predictionQueryKeys.userEventPredictions(eventSlug),
                predictionQueryKeys.eventStats(eventSlug),
                predictionQueryKeys.fightStats(fightId),
                predictionQueryKeys.picks(),
            ].map(queryKey => queryClient.invalidateQueries({ queryKey })),
        );
    }

    const onSuccess = async () => {
        setSettling(true);
        await refresh();
        setSettling(false);
        if (vibration) {
            void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
        onLocked();
    };

    return {
        pending: create.isPending || update.isPending || settling,
        submit: ({ winnerId, method }: PickToSend) => {
            if (!requireOnline()) return;
            const body = {
                predictedWinnerId: winnerId,
                predictedMethod: method,
            };
            if (saved) {
                update.mutate(
                    { predictionId: saved.predictionId, body },
                    { onSuccess },
                );
            } else {
                create.mutate({ fightId, ...body }, { onSuccess });
            }
        },
    };
}
