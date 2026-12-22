import type { FighterSide } from '@/shared/api/mock/round-scoring/round-scoring';

export interface CardRowModel {
    score: string;
    percent: number;
    side: FighterSide | 'even';
    isYours: boolean;
}

export interface JudgeTileModel {
    label: string;
    score: string;
    fans: string;
}
