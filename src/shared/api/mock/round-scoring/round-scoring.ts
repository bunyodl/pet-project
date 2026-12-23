import type { RoundScoringPhase } from '@/shared/types/fight/round-scoring-phase.type';

export type { RoundScoringPhase } from '@/shared/types/fight/round-scoring-phase.type';

export type FighterSide = 'left' | 'right';

export type Margin = 1 | 2 | 3;

export interface SavedRound {
    round: number;
    winner: FighterSide;
    margin: Margin;
    scoredLive: boolean;
}

export interface RefereeDeduction {
    round: number;
    side: FighterSide;
    points: number;
    reason: string;
}

export interface FanRound {
    round: number;
    leftPercent: number;
    rightPercent: number;
    drawPercent: number;
    cards: number;
    tenEightPercent: number;
}

export interface RoundScoringState {
    phase: RoundScoringPhase;
    endedRounds: number;
    currentRound: number | null;
    nextRoundStartsAt: number | null;
    deductions: RefereeDeduction[];
    fans: FanRound[];
}

export interface RoundScoringRequest {
    fightId: number;
    roundCount: number;
    startsAt: number | null;
    eventFinished: boolean;
    forcePhase?: RoundScoringPhase;
    now: number;
}

export interface JudgeCard {
    left: number;
    right: number;
}

export type AfterFightCard =
    | { kind: 'rounds'; rounds: SavedRound[]; scoredAfter: true }
    | { kind: 'fight'; winner: FighterSide; scoredAfter: true };

export interface AfterFightJudging {
    deductions: RefereeDeduction[];
    judges: JudgeCard[];
    fanMatchPercent: number;
}

export interface AfterFightJudgingRequest {
    fightId: number;
    roundCount: number;
    winner: FighterSide | null;
}
