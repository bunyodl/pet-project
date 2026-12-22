import type { DateTimeString } from '@/shared/types/branded.type';
import type { FightDiscipline } from '@/shared/types/fight/fight-discipline.type';

export interface GetFightersRequest {
    name?: string | null;
    nickname?: string | null;
    limit?: number;
    offset?: number;
}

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
    lastFightAt: DateTimeString | null;
}

export interface GetFightersResponse {
    fighters: FighterSummaryResponse[];
    fightersCount: number;
}
