export type RankMovement =
    | { kind: 'up'; places: number }
    | { kind: 'down'; places: number }
    | { kind: 'same' }
    | { kind: 'new' };

export interface RankedFighter {
    rank: number;
    slug: string;
    name: string;
    record: string;
    movement: RankMovement;
}

export interface RankingChampion {
    slug: string;
    name: string;
    record: string;
    titleDefenses: number;
}

export interface WeightClassRanking {
    weightClass: string;
    organization: string;
    sourceUrl: string;
    updatedAt: string | null;
    champion: RankingChampion | null;
    fighters: RankedFighter[];
}

export interface FightingRecordRanking {
    rank: string;
    title: string;
    uri: string;
    discipline: string;
    isPro: boolean;
}

export interface RankedFightingRecord {
    fighterSlug: string;
    fighterName: string;
    record: string | null;
    weightClass: string | null;
    rankings: FightingRecordRanking[] | null;
}

export type AssembleWeightClassRanking = (
    weightClass: string,
    records: RankedFightingRecord[],
) => WeightClassRanking;
