import type {
    FightDetailsResponse,
    FightingRecordDetailsResponse,
    FightingRecordStatsResponse,
} from '@/entities/fighter';

export interface FightDetailsFighter
    extends Pick<
        FightingRecordDetailsResponse,
        | 'record'
        | 'stance'
        | 'slpm'
        | 'sapm'
        | 'strAcc'
        | 'strDef'
        | 'tdAcc'
        | 'tdDef'
        | 'tdAvg'
        | 'subAvg'
    > {
    id: number;
    fullName: string | null;
    slug: string | null;
    nickname: string | null;
    profilePicURI: string | null;
    height: string | null;
    reach: string | null;
    stats: FightingRecordStatsResponse;
}

export interface FightWithFighterStats
    extends Pick<
        FightDetailsResponse,
        | 'id'
        | 'discipline'
        | 'isPro'
        | 'type'
        | 'rounds'
        | 'minutesPerRound'
        | 'lead'
        | 'finishedAtRound'
        | 'finishedAtTime'
        | 'weight'
        | 'weightClass'
        | 'isForTitle'
        | 'result'
        | 'winnerId'
    > {
    fighter1: FightDetailsFighter;
    fighter2: FightDetailsFighter;
}

export interface GetEventFightResponse {
    fight: FightWithFighterStats;
}
