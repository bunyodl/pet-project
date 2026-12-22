import type { FighterSide } from '@/shared/api/mock/round-scoring/round-scoring';

export type Controversy = 'low' | 'medium' | 'high';

export interface FanShare {
    leftPercent: number;
    drawPercent: number;
    rightPercent: number;
}

export interface CardScore {
    left: number;
    right: number;
}

export interface FansVsJudgesRound {
    round: number;
    fans: FanShare;
    live: FanShare;
    after: FanShare;
    tenEightPercent: number;
    judges: CardScore[];
}

export interface FanCardShare {
    card: CardScore;
    percent: number;
}

export interface FansVsJudges {
    fightId: number;
    controversy: Controversy;
    fanCount: number;
    liveCount: number;
    afterCount: number;
    total: FanShare;
    liveTotal: FanShare;
    afterTotal: FanShare;
    rounds: FansVsJudgesRound[];
    swingRound: number | null;
    cards: FanCardShare[];
    judges: CardScore[];
}

export interface FansVsJudgesRequest {
    fightId: number;
    roundCount: number;
    winner: FighterSide | null;
}
