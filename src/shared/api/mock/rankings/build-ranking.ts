import type {
    RankedFighter,
    RankMovement,
    WeightClassRanking,
} from '@/shared/api/mock/rankings/rankings';

export const SAME: RankMovement = { kind: 'same' };
export const NEW: RankMovement = { kind: 'new' };
export const up = (places: number): RankMovement => ({ kind: 'up', places });
export const down = (places: number): RankMovement => ({
    kind: 'down',
    places,
});

type Row = [name: string, record: string, movement: RankMovement];

interface RankingInput {
    weightClass: string;
    organization: string;
    champion: [name: string, record: string, titleDefenses: number];
    rows: Row[];
}

function slugOf(name: string): string {
    return name
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase()
        .replace(/[^a-z]+/g, '-');
}

export function ranking({
    weightClass,
    organization,
    champion,
    rows,
}: RankingInput): WeightClassRanking {
    const [championName, championRecord, titleDefenses] = champion;
    const fighters: RankedFighter[] = rows.map(([name, record, movement], index) => ({
        rank: index + 1,
        slug: slugOf(name),
        name,
        record,
        movement,
    }));
    return {
        weightClass,
        organization,
        sourceUrl: `https://rankings.example.com/${slugOf(weightClass)}`,
        updatedAt: '2026-11-18',
        champion: {
            slug: slugOf(championName),
            name: championName,
            record: championRecord,
            titleDefenses,
        },
        fighters,
    };
}
