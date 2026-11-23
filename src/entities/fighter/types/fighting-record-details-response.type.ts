import type {
    DateTimeString,
    TimeString,
    URIString,
} from '@/shared/types/branded.type';
import type { Timestamps } from '@/shared/types/timestamps.type';

import type { FightDiscipline } from './fight-discipline.type';
import type { FightFighterCardResponse } from './fight-fighter-card-response.type';
import type { FightMediaLinkDetailsResponse } from './fight-media-link-details-response.type';

export interface FightingRecordDetailsResponse {
    fighterId: number;
    record: string | null;
    discipline: FightDiscipline;
    isPro: boolean;
    isNew: boolean;
    weightClass: string | null;
    affiliation: string | null;
    fightPicURI: URIString | null;
    stance: string | null;
    slpm: string | null;
    sapm: string | null;
    strAcc: string | null;
    strDef: string | null;
    tdAcc: string | null;
    tdDef: string | null;
    tdAvg: string | null;
    subAvg: string | null;
    strikingHand: string | null;
    rankings: FightingRecordRankingDetailsResponse[] | null;
    fights: FightingRecordFightsResponse | null;
    stats: FightingRecordStatsResponse | null;
    organizationName: string | null;
    organizationId: number | null;
    organizationSlug: string | null;
}

export interface FightingRecordRankingDetailsResponse extends Timestamps {
    id: number;
    rank: string;
    title: string;
    uri: URIString;
    fighterId: number;
    discipline: FightDiscipline;
    isPro: boolean;
}

export interface FightingRecordFightsResponse {
    amateurFights: FightingRecordFightResponse[];
    proFights: FightingRecordFightResponse[];
    scheduledFights: ScheduledFighterFightResponse[];
    cancelledFights: CancelledFightingRecordFightResponse[];
}

export interface FightingRecordFightResponse {
    id: number;
    discipline: FightDiscipline | null;
    isPro: boolean;
    status: string;
    fighterId: number;
    fighterSlug: string;
    opponentId: number;
    winnerId?: number | null;
    opponentName: string;
    opponentSlug: string;
    fighterRecordBeforeFight?: string | null;
    opponentRecordBeforeFight?: string | null;
    lead?: string | null;
    finishedAtRound?: number | null;
    finishedAtTime?: string | null;
    eventId?: number | null;
    eventName: string;
    eventSlug: string;
    result?: string | null;
    weight: number | string | null;
    weightClass?: string | null;
    type?: string | null;
    fighterSide1: boolean;
    date?: DateTimeString | null;
    time?: TimeString | null;
    timezone?: string | null;
    startsAt?: DateTimeString | null;
    organizationId?: number | null;
    organizationName?: string | null;
    organizationSlug?: string | null;
    mediaLinks: FightMediaLinkDetailsResponse[];
}

export interface ScheduledFighterFightResponse {
    id: number;
    discipline: FightDiscipline;
    isForTitle: boolean;
    title?: string | null;
    isPro: boolean;
    date: DateTimeString | null;
    time: TimeString | DateTimeString | null;
    timezone: string | null;
    startsAt: DateTimeString | null;
    rounds: string | null;
    minutesPerRound: string | null;
    type?: string | null;
    eventId: number;
    eventName: string;
    eventTitle?: string | null;
    eventSlug: string;
    weight?: number | null;
    weightClass?: string | null;
    fighter1Card: FightFighterCardResponse;
    fighter2Card: FightFighterCardResponse;
    mediaLinks: FightMediaLinkDetailsResponse[];
}

export interface CancelledFightingRecordFightResponse {
    id: number;
    discipline: FightDiscipline;
    isPro: boolean;
    status: string;
    fighterId: number;
    fighterSlug: string;
    opponentId: number;
    winnerId?: number | null;
    opponentName: string;
    opponentSlug: string;
    fighterRecordBeforeFight?: string | null;
    opponentRecordBeforeFight?: string | null;
    lead?: string | null;
    finishedAtRound?: number | null;
    finishedAtTime?: string | null;
    eventId?: number | null;
    eventName: string;
    eventSlug: string;
    result?: string | null;
    weight?: number | string | null;
    weightClass?: string | null;
    type?: string | null;
    fighterSide1: boolean;
    date?: DateTimeString | null;
    time?: TimeString | null;
    timezone?: string | null;
    startsAt?: DateTimeString | null;
    organizationId?: number | null;
    organizationName?: string | null;
    organizationSlug?: string | null;
    mediaLinks: FightMediaLinkDetailsResponse[];
}

export interface FightingRecordStatsResponse {
    wins: number;
    losses: number;
    draws: number;
    noContests: number;
    winStats: FightingStatsResponse;
    lossStats: FightingStatsResponse;
}

export interface FightingStatsResponse {
    koTko: MethodStatsResponse;
    submissions: MethodStatsResponse;
    decisions: MethodStatsResponse;
    disqualifications: MethodStatsResponse;
    other: MethodStatsResponse;
}

export interface MethodStatsResponse {
    total: number;
    byRound: FinishRoundCountResponse[];
    unknownRound: number;
}

export interface FinishRoundCountResponse {
    round: number;
    count: number;
}
