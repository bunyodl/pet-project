import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { CreatePredictionRequest } from '../../api/contracts/create-prediction.contract';
import { createPrediction } from '../../api/create-prediction.api';
import { predictionQueryKeys } from '../query-keys';

export function useCreatePrediction() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (body: CreatePredictionRequest) => createPrediction(body),
        onSuccess: () =>
            queryClient.invalidateQueries({
                queryKey: predictionQueryKeys.all,
            }),
    });
}
