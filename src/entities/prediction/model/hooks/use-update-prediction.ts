import { useMutation, useQueryClient } from '@tanstack/react-query';

import type { UpdatePredictionRequest } from '../../api/contracts/update-prediction.contract';
import { updatePrediction } from '../../api/update-prediction.api';
import { predictionQueryKeys } from '../query-keys';

interface UseUpdatePredictionParams {
    predictionId: number;
    body: UpdatePredictionRequest;
}

export function useUpdatePrediction() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ predictionId, body }: UseUpdatePredictionParams) =>
            updatePrediction(predictionId, body),
        onSuccess: () =>
            queryClient.invalidateQueries({
                queryKey: predictionQueryKeys.all,
            }),
    });
}
