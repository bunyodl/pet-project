export type RoundScoringPhase = 'before' | 'live' | 'after';

export interface RoundScoringPhaseInput {
    startsAt: number | null;
    eventFinished: boolean;
    forcePhase?: RoundScoringPhase;
    now: number;
}
