import type { PredictedMethod } from '@/entities/prediction';

import { PICK_METHODS } from '../config/pick-rules';

export function pickableMethod(method: PredictedMethod | null): PredictedMethod | null {
    return method !== null && PICK_METHODS.includes(method) ? method : null;
}
