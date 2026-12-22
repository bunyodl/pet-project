import type { PredictedMethod } from '@/entities/prediction';

import type { PredictionSettings } from '@/shared/api/mock/prediction-settings/prediction-settings';

export type PredictSettings = Pick<
    PredictionSettings,
    'blindPick' | 'confirmBeforeSubmitting' | 'vibration'
>;

export type PredictSheetProps = {
    fightId: number | null;
    onFightChange: (fightId: number) => void;
    onClose: () => void;
    settings: PredictSettings;
};

export type PickChoice = {
    winnerId: number | null;
    method: PredictedMethod | null;
};

export type PickPhase = 'auto' | 'editing' | 'locked';
