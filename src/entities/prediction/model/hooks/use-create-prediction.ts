import { useMutation } from '@tanstack/react-query';

import type { CreatePredictionRequest } from '../../api/contracts/create-prediction.contract';
import { createPrediction } from '../../api/create-prediction.api';

export function useCreatePrediction() {
    return useMutation({
        mutationFn: (body: CreatePredictionRequest) => createPrediction(body),
    });
}
