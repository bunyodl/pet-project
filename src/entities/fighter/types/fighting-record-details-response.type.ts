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
    /** ID of the winner (null for draws/no contests) */
    winnerId?: number | null;
    opponentName: string;
    opponentSlug: string;
    fighterRecordBeforeFight?: string | null;
    opponentRecordBeforeFight?: string | null;
    lead?: string | null;
    /** Round in which the fight ended (null for draws/cancelled) */
    finishedAtRound?: number | null;
    finishedAtTime?: string | null;
    eventId?: number | null;
    eventName: string;
    eventSlug: string;
    result?: string | null;
    // spec gap: sent by the API as a numeric string (see reference/api/DIFF.md)
    weight: number | string | null;
    weightClass?: string | null;
    type?: string | null;
    fighterSide1: boolean;
    date?: DateTimeString | null;
    time?: TimeString | null;
    /** IANA timezone the date/time above are expressed in. Null when never recorded. */
    timezone?: string | null;
    /** Absolute start instant of the event in UTC. When `time` is null it only marks the event day. */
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
    /** IANA timezone the date/time above are expressed in. Null when never recorded. */
    timezone: string | null;
    /** Absolute start instant of the event in UTC. When `time` is null it only marks the event day. */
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
    /** ID of the winner (null for cancelled fights) */
    winnerId?: number | null;
    opponentName: string;
    opponentSlug: string;
    fighterRecordBeforeFight?: string | null;
    opponentRecordBeforeFight?: string | null;
    lead?: string | null;
    /** Always null for cancelled fights */
    finishedAtRound?: number | null;
    /** Always null for cancelled fights */
    finishedAtTime?: string | null;
    eventId?: number | null;
    eventName: string;
    eventSlug: string;
    result?: string | null;
    // spec gap: sent by the API as a numeric string (see reference/api/DIFF.md)
    weight?: number | string | null;
    weightClass?: string | null;
    type?: string | null;
    fighterSide1: boolean;
    date?: DateTimeString | null;
    time?: TimeString | null;
    /** IANA timezone the date/time above are expressed in. Null when never recorded. */
    timezone?: string | null;
    /** Absolute start instant of the event in UTC. When `time` is null it only marks the event day. */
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
