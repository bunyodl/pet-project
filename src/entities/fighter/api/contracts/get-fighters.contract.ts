import type { DateTimeString } from '@/shared/types/branded.type';

import type { FightDiscipline } from '../../types/fight-discipline.type';

/**
 * Request parameters for listing fighters.
 */
export interface GetFightersRequest {
    name?: string | null;
    nickname?: string | null;
    limit?: number;
    offset?: number;
}

/**
 * Summary of a fighter's record in a specific discipline.
 * Matches FightingRecordSummaryDTO from the OpenAPI spec.
 */
export interface FightingRecordSummaryResponse {
    fighterId: number;
    discipline: FightDiscipline;
    isPro: boolean;
    weightClass: string | null;
    fightPicURI: string | null;
    organizationId: number | null;
    organizationName: string | null;
    organizationSlug: string | null;
}

/**
 * Summary information for a fighter in list views.
 * Matches FighterSummaryDTO from the OpenAPI spec.
 */
export interface FighterSummaryResponse {
    id: number;
    slug: string;
    fullName: string;
    nickname: string | null;
    profilePicURI: string | null;
    dateOfBirth: string | null;
    regionId: number | null;
    regionName: string | null;
    fightingRecord: FightingRecordSummaryResponse | null;
    updatedAt: DateTimeString | null;
    /** Start of the most recent bout whose event has already started. */
    lastFightAt: DateTimeString | null;
}

/**
 * Response from the fighters list API.
 * Matches ListFightersResponseDTO from the OpenAPI spec.
 */
export interface GetFightersResponse {
    fighters: FighterSummaryResponse[];
    fightersCount: number;
}
