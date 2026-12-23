import type { ReactNode } from 'react';

import type { PredictedMethod } from '@/entities/prediction';

import type { PredictionSettings } from '@/shared/api/mock/prediction-settings/prediction-settings';
import type { FocusTarget } from '@/shared/ui/overlay-layer';

export type PredictSettings = Pick<
    PredictionSettings,
    'blindPick' | 'confirmBeforeSubmitting' | 'vibration'
>;

export interface PredictSheetProps {
    fightId: number | null;
    eventSlug?: string | null;
    onFightChange: (fightId: number) => void;
    onClose: () => void;
    settings: PredictSettings;
    returnTo?: string;
    socialSignIn?: ReactNode;
    returnFocusRef?: FocusTarget;
}

export interface PickChoice {
    winnerId: number | null;
    method: PredictedMethod | null;
}

export interface ReadyPick {
    winnerId: number;
    method: PredictedMethod;
}

export type PickPhase = 'auto' | 'editing' | 'locked';

export type SheetStep = 'pick' | 'saved' | 'waiting' | 'done';
