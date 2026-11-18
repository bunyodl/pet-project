import { useMutation } from '@tanstack/react-query';

import type { UpdatePredictionRequest } from '../../api/contracts/update-prediction.contract';
import { updatePrediction } from '../../api/update-prediction.api';

interface UseUpdatePredictionParams {
    predictionId: number;
    body: UpdatePredictionRequest;
}

export function useUpdatePrediction() {
    return useMutation({
        mutationFn: ({ predictionId, body }: UseUpdatePredictionParams) =>
            updatePrediction(predictionId, body),
    });
}
