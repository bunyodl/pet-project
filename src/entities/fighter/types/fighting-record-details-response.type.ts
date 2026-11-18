import type {
    DateTimeString,
    TimeString,
    URIString,
} from '@/shared/types/branded.type';
import type { Timestamps } from '@/shared/types/timestamps.type';

import type { FightDiscipline } from './fight-discipline.type';
import type { FightFighterCardResponse } from './fight-fighter-card-response.type';
import type { FightMediaLinkDetailsResponse } from './fight-media-link-details-response.type';

/**
 * Fighter's record details for a specific discipline.
 * Contains stats, rankings, and fight history for one discipline.
 * Matches FightingRecordDetailsDTO from the OpenAPI spec.
 */
export interface FightingRecordDetailsResponse {
    /** Fighter ID this record belongs to */
    fighterId: number;
    /** Win-Loss-Draw record string (e.g., "23-3-0") */
    record: string | null;
    /** Combat discipline for this record */
    discipline: FightDiscipline;
    /** Whether this is a professional record */
    isPro: boolean;
    /** Whether this record was recently added */
    isNew: boolean;
    /** Fighter's weight class in this discipline */
    weightClass: string | null;
    /** Fighter's gym or team affiliation */
    affiliation: string | null;
    /** URL to fighter's fight picture for this discipline */
    fightPicURI: URIString | null;
    /** Fighter's stance (e.g., "Orthodox", "Southpaw") */
    stance: string | null;
    /** Significant strikes landed per minute */
    slpm: string | null;
    /** Significant strikes absorbed per minute */
    sapm: string | null;
    /** Striking accuracy percentage */
    strAcc: string | null;
    /** Striking defense percentage */
    strDef: string | null;
    /** Takedown accuracy percentage */
    tdAcc: string | null;
    /** Takedown defense percentage */
    tdDef: string | null;
    /** Average takedowns per 15 minutes */
    tdAvg: string | null;
    /** Average submissions attempted per 15 minutes */
    subAvg: string | null;
    /** Dominant striking hand */
    strikingHand: string | null;
    /** Fighter's rankings in this discipline */
    rankings: FightingRecordRankingDetailsResponse[] | null;
    /** All fights in this discipline grouped by category */
    fights: FightingRecordFightsResponse | null;
    /** Win/loss statistics breakdown */
    stats: FightingRecordStatsResponse | null;
    /** Organization name (e.g., "UFC") */
    organizationName: string | null;
    /** Organization ID if affiliated */
    organizationId: number | null;
    /** Organization URL slug */
    organizationSlug: string | null;
}

/**
 * Fighter's ranking information in a specific organization or division.
 * Matches FightingRecordRankingDTO from the OpenAPI spec.
 */
export interface FightingRecordRankingDetailsResponse extends Timestamps {
    /** Unique ranking identifier */
    id: number;
    /** Ranking position (e.g., "#1", "Champion") */
    rank: string;
    /** Ranking title or division name */
    title: string;
    /** URL to the ranking source */
    uri: URIString;
    /** Fighter ID this ranking belongs to */
    fighterId: number;
    /** Combat discipline for this ranking */
    discipline: FightDiscipline;
    /** Whether this is a professional ranking */
    isPro: boolean;
}

/**
 * Container for all fights in a fighting record, grouped by category.
 */
export interface FightingRecordFightsResponse {
    /** List of amateur fights */
    amateurFights: FightingRecordFightResponse[];
    /** List of professional fights */
    proFights: FightingRecordFightResponse[];
    /** List of upcoming scheduled fights */
    scheduledFights: ScheduledFighterFightResponse[];
    /** List of cancelled fights */
    cancelledFights: CancelledFightingRecordFightResponse[];
}

/**
 * Details of a completed or past fight in a fighter's record.
 */
export interface FightingRecordFightResponse {
    /** Unique fight identifier */
    id: number;
    /** Combat discipline */
    discipline: FightDiscipline | null;
    /** Whether this was a professional fight */
    isPro: boolean;
    /** Fight status (e.g., "finished") */
    status: string;
    /** ID of the fighter this record belongs to */
    fighterId: number;
    /** URL slug of the fighter */
    fighterSlug: string;
    /** Opponent's fighter ID */
    opponentId: number;
    /** ID of the winner (null for draws/no contests) */
    winnerId?: number | null;
    /** Opponent's display name */
    opponentName: string;
    /** Opponent's URL slug */
    opponentSlug: string;
    /** Fighter's record before this fight (e.g., "22-3-0") */
    fighterRecordBeforeFight?: string | null;
    /** Opponent's record before this fight */
    opponentRecordBeforeFight?: string | null;
    /** Fight result description (e.g., "Submission, Rear Naked Choke") */
    lead?: string | null;
    /** Round in which the fight ended (null for draws/cancelled) */
    finishedAtRound?: number | null;
    /** Time within the round when the fight ended, zero-padded mm:ss (e.g., "04:04"); never present without a round */
    finishedAtTime?: string | null;
    /** Event ID where fight took place */
    eventId?: number | null;
    /** Event name */
    eventName: string;
    /** Event URL slug */
    eventSlug: string;
    /** Fight result type (e.g., "Submission", "KO/TKO", "Decision") */
    result?: string | null;
    /** Fight weight in pounds */
    // spec gap: sent by the API as a numeric string (see reference/api/DIFF.md)
    weight: number | string | null;
    /** Weight class name (e.g., "Lightweight") */
    weightClass?: string | null;
    /** Fight type description (e.g., "Main Event", "Title Fight") */
    type?: string | null;
    /** Whether the fighter was on side 1 (left) of the matchup */
    fighterSide1: boolean;
    /** Fight date in ISO format */
    date?: DateTimeString | null;
    /** Fight time */
    time?: TimeString | null;
    /** IANA timezone the date/time above are expressed in. Null when never recorded. */
    timezone?: string | null;
    /** Absolute start instant of the event in UTC. When `time` is null it only marks the event day. */
    startsAt?: DateTimeString | null;
    /** Organization ID, absent on some records */
    organizationId?: number | null;
    organizationName?: string | null;
    organizationSlug?: string | null;
    /** Related media links for this fight */
    mediaLinks: FightMediaLinkDetailsResponse[];
}

/**
 * Details of an upcoming scheduled fight.
 */
export interface ScheduledFighterFightResponse {
    /** Unique fight identifier */
    id: number;
    /** Combat discipline */
    discipline: FightDiscipline;
    /** Whether this fight is for a championship title */
    isForTitle: boolean;
    /** Title being contested (if title fight) */
    title?: string | null;
    /** Whether this is a professional fight */
    isPro: boolean;
    /** Scheduled fight date in ISO format */
    date: DateTimeString | null;
    /** Scheduled fight time */
    time: TimeString | DateTimeString | null;
    /** IANA timezone the date/time above are expressed in. Null when never recorded. */
    timezone: string | null;
    /** Absolute start instant of the event in UTC. When `time` is null it only marks the event day. */
    startsAt: DateTimeString | null;
    /** Number of scheduled rounds */
    rounds: string | null;
    /** Minutes per round */
    minutesPerRound: string | null;
    /** Fight type description */
    type?: string | null;
    /** Event ID */
    eventId: number;
    /** Event name */
    eventName: string;
    /** Event title/headline */
    eventTitle?: string | null;
    /** Event URL slug */
    eventSlug: string;
    /** Fight weight in pounds */
    weight?: number | null;
    /** Weight class name */
    weightClass?: string | null;
    /** Fighter 1 card information */
    fighter1Card: FightFighterCardResponse;
    /** Fighter 2 card information */
    fighter2Card: FightFighterCardResponse;
    /** Related media links */
    mediaLinks: FightMediaLinkDetailsResponse[];
}

/**
 * Details of a cancelled fight from a fighter's record.
 */
export interface CancelledFightingRecordFightResponse {
    /** Unique fight identifier */
    id: number;
    /** Combat discipline */
    discipline: FightDiscipline;
    /** Whether this was a professional fight */
    isPro: boolean;
    /** Fight status (should be "cancelled") */
    status: string;
    /** ID of the fighter this record belongs to */
    fighterId: number;
    /** URL slug of the fighter */
    fighterSlug: string;
    /** Opponent's fighter ID */
    opponentId: number;
    /** ID of the winner (null for cancelled fights) */
    winnerId?: number | null;
    /** Opponent's display name */
    opponentName: string;
    /** Opponent's URL slug */
    opponentSlug: string;
    /** Fighter's record before this fight */
    fighterRecordBeforeFight?: string | null;
    /** Opponent's record before this fight */
    opponentRecordBeforeFight?: string | null;
    /** Cancellation reason or description */
    lead?: string | null;
    /** Always null for cancelled fights */
    finishedAtRound?: number | null;
    /** Always null for cancelled fights */
    finishedAtTime?: string | null;
    /** Event ID where fight was scheduled */
    eventId?: number | null;
    /** Event name */
    eventName: string;
    /** Event URL slug */
    eventSlug: string;
    /** Result (typically "Cancelled") */
    result?: string | null;
    /** Fight weight in pounds */
    // spec gap: sent by the API as a numeric string (see reference/api/DIFF.md)
    weight?: number | string | null;
    /** Weight class name */
    weightClass?: string | null;
    /** Fight type description */
    type?: string | null;
    /** Whether the fighter was on side 1 of the matchup */
    fighterSide1: boolean;
    /** Originally scheduled date */
    date?: DateTimeString | null;
    /** Originally scheduled time */
    time?: TimeString | null;
    /** IANA timezone the date/time above are expressed in. Null when never recorded. */
    timezone?: string | null;
    /** Absolute start instant of the event in UTC. When `time` is null it only marks the event day. */
    startsAt?: DateTimeString | null;
    /** Organization ID, absent on some records */
    organizationId?: number | null;
    organizationName?: string | null;
    organizationSlug?: string | null;
    /** Related media links */
    mediaLinks: FightMediaLinkDetailsResponse[];
}

/**
 * Win/loss/draw statistics for a fighting record.
 */
export interface FightingRecordStatsResponse {
    /** Total wins; always equals the sum of every method total in winStats */
    wins: number;
    /** Total losses; always equals the sum of every method total in lossStats */
    losses: number;
    /** Total number of draws */
    draws: number;
    /** Total number of no contests */
    noContests: number;
    /** Breakdown of wins by method */
    winStats: FightingStatsResponse;
    /** Breakdown of losses by method */
    lossStats: FightingStatsResponse;
}

/**
 * Breakdown of fight outcomes by finish method.
 */
export interface FightingStatsResponse {
    /** KO/TKO finishes */
    koTko: MethodStatsResponse;
    /** Submission finishes */
    submissions: MethodStatsResponse;
    /** Decision outcomes */
    decisions: MethodStatsResponse;
    /** Disqualification outcomes */
    disqualifications: MethodStatsResponse;
    /** Outcomes whose method cannot be attributed */
    other: MethodStatsResponse;
}

/**
 * Totals and per-round breakdown for a single finish method.
 */
export interface MethodStatsResponse {
    /** Total outcomes for this method */
    total: number;
    /**
     * Per-round finish counts, ascending, only rounds with at least one finish.
     * Populated for koTko and submissions only; always empty for the rest.
     */
    byRound: FinishRoundCountResponse[];
    /** Finishes with no recorded round; always 0 for methods without a breakdown */
    unknownRound: number;
}

/**
 * Finish count for a single round.
 */
export interface FinishRoundCountResponse {
    /** Round number (1-based) */
    round: number;
    /** Number of finishes in this round */
    count: number;
}
