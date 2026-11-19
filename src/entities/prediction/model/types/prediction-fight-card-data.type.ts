import type { FightOutcome, ResultOutcome } from '@/entities/event';

import type { PredictedMethod } from '../../config/predicted-methods';

export interface PredictionFightCardFighter {
    id: number;
    fullName: string;
    slug: string | null;
    nickname: string | null;
    imageURI: string | null;
    record: string | null;
}

export type FighterBorderMode =
    | { type: 'none' }
    | { type: 'outcome'; outcome: FightOutcome }
    | { type: 'won' };

export interface PredictionFightCardData {
    fightId: number;
    title: string;
    roundsLabel: string | null;
    isForTitle: boolean;
    resultText: string | null;
    resultOutcome: ResultOutcome;
    fighter1: PredictionFightCardFighter;
    fighter2: PredictionFightCardFighter;
    fighter1Border: FighterBorderMode;
    fighter2Border: FighterBorderMode;
    fighter1Dimmed: boolean;
    fighter2Dimmed: boolean;
    predictedMethod?: PredictedMethod;
    predictionsEnabled?: boolean;
}
