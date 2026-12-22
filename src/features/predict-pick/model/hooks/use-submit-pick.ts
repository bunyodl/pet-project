import * as Haptics from 'expo-haptics';

import {
    type PredictedMethod,
    type UserEventPrediction,
    useCreatePrediction,
    useUpdatePrediction,
} from '@/entities/prediction';

import { requireOnline } from '@/shared/lib/offline/require-online';

type UseSubmitPickParams = {
    fightId: number;
    saved: UserEventPrediction | undefined;
    vibration: boolean;
    onLocked: () => void;
};

type PickToSend = { winnerId: number; method: PredictedMethod };

export function useSubmitPick({
    fightId,
    saved,
    vibration,
    onLocked,
}: UseSubmitPickParams) {
    const create = useCreatePrediction();
    const update = useUpdatePrediction();

    const onSuccess = () => {
        if (vibration) {
            void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
        onLocked();
    };

    return {
        pending: create.isPending || update.isPending,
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
