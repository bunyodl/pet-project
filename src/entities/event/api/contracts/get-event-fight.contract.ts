import type {
    FightDiscipline,
    FightingRecordStatsResponse,
    FightResult,
} from '@/entities/fighter';

export interface FightDetailsFighter {
    id: number;
    fullName: string | null;
    slug: string | null;
    nickname: string | null;
    profilePicURI: string | null;
    height: string | null;
    reach: string | null;
    stance: string | null;
    record: string | null;
    slpm: string | null;
    sapm: string | null;
    strAcc: string | null;
    strDef: string | null;
    tdAcc: string | null;
    tdDef: string | null;
    tdAvg: string | null;
    subAvg: string | null;
    stats: FightingRecordStatsResponse;
}

export interface FightWithFighterStats {
    id: number;
    discipline: FightDiscipline;
    isPro: boolean;
    type: string | null;
    rounds: string | null;
    minutesPerRound: string | null;
    lead: string | null;
    finishedAtRound: number | null;
    finishedAtTime: string | null;
    // Contracted fight weight in pounds (catch weight / weight limit for the bout)
    weight: number | null;
    weightClass: string | null;
    isForTitle: boolean;
    result: FightResult | null;
    winnerId: number | null;
    fighter1: FightDetailsFighter;
    fighter2: FightDetailsFighter;
}

export interface GetEventFightResponse {
    fight: FightWithFighterStats;
}
