import type { PredictedMethod } from '@/entities/prediction';

export interface PendingPick {
    eventSlug: string;
    fightId: number;
    winnerId: number;
    method: PredictedMethod;
    savedAt: string;
    lockAt: number | null;
    returnTo: string;
}

export type ApplyPendingResult = 'applied' | 'expired' | 'busy' | 'none';
